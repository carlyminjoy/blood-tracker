import type { SupabaseClient } from '@supabase/supabase-js';

export interface Workspace {
  real: { blood: unknown[]; wear: unknown[]; reports: unknown[]; wearImports: unknown[]; plan: Record<string, unknown> };
  examplePlan: Record<string, unknown>;
  mode: 'personal' | 'example';
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateWorkspace(value: unknown): Workspace {
  const book = isObject(value) ? value.real : undefined;
  if (!isObject(value) || !isObject(book) || !isObject(value.examplePlan) ||
      !isObject(book.plan) || !['personal', 'example'].includes(String(value.mode)) ||
      !['blood', 'wear', 'reports', 'wearImports'].every(key => Array.isArray(book[key]))) {
    throw new Error('The saved workspace could not be read. No data has been replaced.');
  }
  // Preserve arbitrary biomarker fields; clinical validation stays in the import layer.
  return value as unknown as Workspace;
}

export function emptyWorkspace(): Workspace {
  return { real: { blood: [], wear: [], reports: [], wearImports: [], plan: {} }, examplePlan: {}, mode: 'personal' };
}

export class WorkspaceRepository {
  private revision: number | null = null;
  constructor(private client: SupabaseClient, private userId: string) {}

  async load(): Promise<Workspace> {
    const { data, error } = await this.client.from('forma_workspaces')
      .select('data,revision').eq('user_id', this.userId).maybeSingle();
    if (error) throw new Error('Unable to load your workspace. Please retry.');
    if (!data) return emptyWorkspace();
    if (!Number.isSafeInteger(data.revision) || data.revision < 1) throw new Error('Invalid workspace revision.');
    this.revision = data.revision;
    return validateWorkspace(data.data);
  }

  async save(workspace: Workspace): Promise<void> {
    validateWorkspace(workspace);
    const nextRevision = (this.revision ?? 0) + 1;
    const row = { user_id: this.userId, data: workspace, revision: nextRevision, updated_at: new Date().toISOString() };
    const request = this.revision === null
      ? this.client.from('forma_workspaces').insert(row)
      : this.client.from('forma_workspaces').update(row).eq('user_id', this.userId).eq('revision', this.revision);
    const { data, error } = await request.select('revision').maybeSingle();
    if (error?.code === '23505' || (!error && !data)) {
      throw new Error('Another tab or device changed this workspace. Download your unsaved changes, then reload.');
    }
    if (error) throw new Error('Cloud save failed. Your changes remain in this tab. Retry before leaving.');
    this.revision = nextRevision;
  }
}

/** Serialises writes and keeps the newest snapshot available after a failed request. */
export class SaveQueue {
  private pending: Workspace | undefined;
  private running: Promise<void> | undefined;
  private latest: Workspace | undefined;
  constructor(private write: (value: Workspace) => Promise<void>, private status: (message: string) => void) {}

  get dirty(): boolean { return Boolean(this.pending || this.running); }
  get snapshot(): Workspace | undefined { return this.latest; }

  enqueue(value: Workspace): void {
    this.latest = structuredClone(value);
    this.pending = this.latest;
    void this.flush();
  }

  async flush(): Promise<void> {
    if (this.running) return this.running;
    this.running = this.drain();
    try { await this.running; } finally { this.running = undefined; }
  }

  private async drain(): Promise<void> {
    while (this.pending) {
      const snapshot = this.pending;
      this.pending = undefined;
      this.status('Saving…');
      try { await this.write(snapshot); }
      catch (error) {
        this.pending ??= snapshot;
        this.status(error instanceof Error ? error.message : 'Cloud save failed. Please retry.');
        return;
      }
    }
    this.status('Saved to your account');
  }
}
