import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  House,
  Inbox,
  ListChecks,
  MessageSquareText,
  Plus,
  RefreshCw,
  ScrollText,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { Trans, useLingui } from "@lingui/react/macro";
import { isHomeProject, isHomeProjectId } from "@/shared/homeScope";
import { useAppStore } from "@/renderer/state/appStore";
import { useSharedSettings } from "@/renderer/state/sharedSettingsStore";
import { openThread } from "@/renderer/actions/threadActions";
import { ThreadProviderIcon } from "@/renderer/components/providers/ThreadProviderIcon";
import { RelativeTime } from "@/renderer/components/common/RelativeTime";
import type { SynCoreStatusProjection } from "@/shared/contracts/syn-core-status";
import type { SynCoreAttentionProjection } from "@/shared/contracts/syn-core-attention";
import type { SynCoreSecretaryProjection } from "@/shared/contracts/syn-core-secretary";
import type { SynCoreAuditProjection } from "@/shared/contracts/syn-core-audit";

function SynStatusPanel() {
  const { t } = useLingui();
  const [status, setStatus] = useState<SynCoreStatusProjection | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const bridge = typeof window !== "undefined" ? window.poracode : undefined;
    if (!bridge || typeof bridge.getSynCoreStatus !== "function") {
      setStatus({
        bridge: "unavailable",
        secretary: null,
        globalSupervisor: null,
        observedAt: Date.now(),
      });
      return;
    }
    setLoading(true);
    try {
      setStatus(await bridge.getSynCoreStatus());
    } catch (error) {
      setStatus({
        bridge: "error",
        secretary: null,
        globalSupervisor: null,
        observedAt: Date.now(),
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    const retryTimer = window.setTimeout(() => void refresh(), 750);
    return () => window.clearTimeout(retryTimer);
  }, []);

  const ready = status?.bridge === "ready";
  return (
    <section
      className="w-full border border-[var(--hairline)] bg-[var(--background)] px-4 py-3"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        {ready ? (
          <CheckCircle2 className="size-4 text-green-500" />
        ) : status?.bridge === "error" ? (
          <AlertCircle className="size-4 text-red-400" />
        ) : (
          <Activity className="size-4 text-muted" />
        )}
        <h2 className="text-sm font-semibold text-foreground">
          <Trans>Syn status</Trans>
        </h2>
        <span className="text-xs text-muted">
          {!status ? (
            <Trans>Loading</Trans>
          ) : status.bridge === "error" ? (
            <Trans>Error</Trans>
          ) : ready ? (
            <Trans>Connected</Trans>
          ) : (
            <Trans>Unavailable</Trans>
          )}
        </span>
        <button
          type="button"
          aria-label={t`Refresh Syn status`}
          title={t`Refresh Syn status`}
          className="ml-auto rounded p-1 text-muted transition-colors hover:bg-[var(--row-hover)] hover:text-foreground"
          onClick={() => void refresh()}
          disabled={loading}
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>
      {ready && status.secretary && status.globalSupervisor ? (
        <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
          <div>
            <span className="text-muted">
              <Trans>Secretary</Trans>
            </span>
            <p className="font-medium text-foreground">{status.secretary.sessionState ?? "-"}</p>
          </div>
          <div>
            <span className="text-muted">
              <Trans>Global supervisor</Trans>
            </span>
            <p className="font-medium text-foreground">
              {status.globalSupervisor.availability ?? "-"}
            </p>
          </div>
          <div>
            <span className="text-muted">
              <Trans>Read only</Trans>
            </span>
            <p className="font-medium text-foreground">
              {status.globalSupervisor.readOnly === true ? <Trans>Yes</Trans> : <Trans>No</Trans>}
            </p>
          </div>
          <div>
            <span className="text-muted">
              <Trans>Project writes</Trans>
            </span>
            <p className="font-medium text-foreground">
              {status.globalSupervisor.projectWriteCapability === true ? (
                <Trans>Enabled</Trans>
              ) : (
                <Trans>Disabled</Trans>
              )}
            </p>
          </div>
        </div>
      ) : status?.error ? (
        <p className="mt-2 truncate text-xs text-muted" title={status.error}>
          {status.error}
        </p>
      ) : null}
    </section>
  );
}

function SynAttentionPanel() {
  const { t } = useLingui();
  const [projection, setProjection] = useState<SynCoreAttentionProjection | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const bridge = typeof window !== "undefined" ? window.poracode : undefined;
    if (!bridge || typeof bridge.getSynCoreAttention !== "function") {
      setProjection({
        bridge: "unavailable",
        scopeSourceWatermark: null,
        inboxItems: [],
        openLoops: [],
        observedAt: Date.now(),
      });
      return;
    }
    setLoading(true);
    try {
      setProjection(await bridge.getSynCoreAttention());
    } catch (error) {
      setProjection({
        bridge: "error",
        scopeSourceWatermark: null,
        inboxItems: [],
        openLoops: [],
        observedAt: Date.now(),
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    const retryTimer = window.setTimeout(() => void refresh(), 750);
    return () => window.clearTimeout(retryTimer);
  }, []);

  const ready = projection?.bridge === "ready";
  const total = (projection?.inboxItems.length ?? 0) + (projection?.openLoops.length ?? 0);
  const items = [...(projection?.inboxItems ?? []), ...(projection?.openLoops ?? [])].slice(0, 3);
  return (
    <section
      className="w-full border border-[var(--hairline)] bg-[var(--background)] px-4 py-3"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <Inbox className={`size-4 ${ready && total > 0 ? "text-amber-400" : "text-muted"}`} />
        <h2 className="text-sm font-semibold text-foreground">
          <Trans>Attention</Trans>
        </h2>
        <span className="text-xs text-muted">
          {!projection ? (
            <Trans>Loading</Trans>
          ) : projection.bridge === "error" ? (
            <Trans>Error</Trans>
          ) : ready ? (
            `${total}`
          ) : (
            <Trans>Unavailable</Trans>
          )}
        </span>
        <button
          type="button"
          aria-label={t`Refresh attention`}
          title={t`Refresh attention`}
          className="ml-auto rounded p-1 text-muted transition-colors hover:bg-[var(--row-hover)] hover:text-foreground"
          onClick={() => void refresh()}
          disabled={loading}
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>
      {ready ? (
        <div className="mt-3 flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2 text-muted">
            <Inbox className="size-3.5" />
            <span>
              <Trans>Inbox</Trans>
            </span>
            <span className="ml-auto font-mono tabular-nums text-foreground">
              {projection.inboxItems.length}
            </span>
            <ListChecks className="ml-3 size-3.5" />
            <span>
              <Trans>Open loops</Trans>
            </span>
            <span className="font-mono tabular-nums text-foreground">
              {projection.openLoops.length}
            </span>
          </div>
          {items.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-2 text-muted">
                  <span className="min-w-0 flex-1 truncate">{item.priorityReason}</span>
                  <span className="shrink-0 font-medium text-foreground">{item.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">
              <Trans>No open attention</Trans>
            </p>
          )}
        </div>
      ) : projection?.error ? (
        <p className="mt-2 truncate text-xs text-muted" title={projection.error}>
          {projection.error}
        </p>
      ) : null}
    </section>
  );
}

function SynSecretaryPanel() {
  const { t } = useLingui();
  const [projection, setProjection] = useState<SynCoreSecretaryProjection | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const bridge = typeof window !== "undefined" ? window.poracode : undefined;
    if (!bridge || typeof bridge.getSynCoreSecretary !== "function") {
      setProjection({ status: "unavailable", orderedItemRefs: [], turns: [] });
      return;
    }
    setLoading(true);
    try {
      setProjection(await bridge.getSynCoreSecretary());
    } catch (error) {
      setProjection({
        status: "error",
        orderedItemRefs: [],
        turns: [],
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    const retryTimer = window.setTimeout(() => void refresh(), 750);
    return () => window.clearTimeout(retryTimer);
  }, []);

  const ready = projection?.status === "ready";
  const dailyLabel =
    projection?.dailyStatus === "READY"
      ? t`Ready`
      : projection?.dailyStatus === "DISABLED"
        ? t`Disabled`
        : t`Unavailable`;
  return (
    <section
      className="w-full border border-[var(--hairline)] bg-[var(--background)] px-4 py-3"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <MessageSquareText className="size-4 text-muted" />
        <h2 className="text-sm font-semibold text-foreground">
          <Trans>Secretary</Trans>
        </h2>
        <span className="text-xs text-muted">
          {!projection ? (
            <Trans>Loading</Trans>
          ) : projection.status === "error" ? (
            <Trans>Error</Trans>
          ) : ready ? (
            dailyLabel
          ) : (
            <Trans>Unavailable</Trans>
          )}
        </span>
        <button
          type="button"
          aria-label={t`Refresh secretary`}
          title={t`Refresh secretary`}
          className="ml-auto rounded p-1 text-muted transition-colors hover:bg-[var(--row-hover)] hover:text-foreground"
          onClick={() => void refresh()}
          disabled={loading}
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>
      {ready ? (
        <div className="mt-3 flex flex-col gap-2 text-xs">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-muted">
            <div>
              <span>
                <Trans>Brief items</Trans>
              </span>
              <p className="font-mono tabular-nums text-foreground">
                {projection.orderedItemRefs.length}
              </p>
            </div>
            <div>
              <span>
                <Trans>History turns</Trans>
              </span>
              <p className="font-mono tabular-nums text-foreground">{projection.turns.length}</p>
            </div>
          </div>
          {projection.orderedItemRefs.length === 0 && projection.turns.length === 0 ? (
            <p className="text-muted">
              <Trans>No brief or conversation history</Trans>
            </p>
          ) : null}
        </div>
      ) : projection?.error ? (
        <p className="mt-2 truncate text-xs text-muted" title={projection.error}>
          {projection.error}
        </p>
      ) : null}
    </section>
  );
}

function SynAuditPanel() {
  const { t } = useLingui();
  const [projection, setProjection] = useState<SynCoreAuditProjection | null>(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    const bridge = typeof window !== "undefined" ? window.poracode : undefined;
    if (!bridge || typeof bridge.getSynCoreAudit !== "function") {
      setProjection({ status: "unavailable", revision: 0, entries: [] });
      return;
    }
    setLoading(true);
    try {
      setProjection(await bridge.getSynCoreAudit());
    } catch (error) {
      setProjection({
        status: "error",
        revision: 0,
        entries: [],
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    const retryTimer = window.setTimeout(() => void refresh(), 750);
    return () => window.clearTimeout(retryTimer);
  }, []);

  const ready = projection?.status === "ready";
  const entries = projection?.entries.slice(0, 4) ?? [];
  return (
    <section
      className="w-full border border-[var(--hairline)] bg-[var(--background)] px-4 py-3"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <ScrollText className="size-4 text-muted" />
        <h2 className="text-sm font-semibold text-foreground">
          <Trans>Audit ledger</Trans>
        </h2>
        <span className="text-xs text-muted">
          {!projection ? (
            <Trans>Loading</Trans>
          ) : projection.status === "error" ? (
            <Trans>Error</Trans>
          ) : ready ? (
            `${projection.entries.length}`
          ) : (
            <Trans>Unavailable</Trans>
          )}
        </span>
        <button
          type="button"
          aria-label={t`Refresh audit`}
          title={t`Refresh audit`}
          className="ml-auto rounded p-1 text-muted transition-colors hover:bg-[var(--row-hover)] hover:text-foreground"
          onClick={() => void refresh()}
          disabled={loading}
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>
      {ready ? (
        <div className="mt-3 flex flex-col gap-2 text-xs">
          <div className="flex items-center gap-2 text-muted">
            <span>
              <Trans>Revision</Trans>
            </span>
            <span className="font-mono tabular-nums text-foreground">{projection.revision}</span>
            <span className="ml-auto">
              <Trans>Entries</Trans>
            </span>
            <span className="font-mono tabular-nums text-foreground">
              {projection.entries.length}
            </span>
          </div>
          {entries.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              {entries.map((entry) => (
                <div key={entry.eventId} className="flex items-center gap-2 text-muted">
                  <span className="min-w-0 flex-1 truncate" title={entry.eventType}>
                    {entry.eventType}
                  </span>
                  {entry.targetRef ? (
                    <span className="max-w-[45%] shrink-0 truncate font-mono text-foreground">
                      {entry.targetRef}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">
              <Trans>No audit entries</Trans>
            </p>
          )}
        </div>
      ) : projection?.error ? (
        <p className="mt-2 truncate text-xs text-muted" title={projection.error}>
          {projection.error}
        </p>
      ) : null}
    </section>
  );
}

export function HomeView() {
  const homeScopeEnabled = useSharedSettings((state) => state.homeScopeEnabled);
  const homeProject = useAppStore((state) => state.projects.find(isHomeProject));
  const projects = useAppStore(
    useShallow((state) =>
      state.projects.filter((project) => !project.disabled && !isHomeProject(project)),
    ),
  );
  const recentThreads = useAppStore(
    useShallow((state) =>
      state.threads
        .filter(
          (t) => !t.done && !t.archived && (homeScopeEnabled || !isHomeProjectId(t.projectId)),
        )
        .toSorted((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 8),
    ),
  );
  const openDraft = useAppStore((state) => state.openDraft);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-full min-h-0 flex-col px-8 py-8">
        <div className="mx-auto flex h-full w-full max-w-[560px] flex-col">
          <div className="flex flex-1 flex-col justify-center">
            <div className="flex w-full flex-col gap-8">
              <SynStatusPanel />
              <SynAttentionPanel />
              <SynSecretaryPanel />
              <SynAuditPanel />
              {(homeScopeEnabled && homeProject) || projects.length > 0 ? (
                <section>
                  <div className="flex flex-col gap-1">
                    {homeScopeEnabled && homeProject ? (
                      <button
                        className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-[var(--row-hover)]"
                        onClick={() => openDraft(homeProject.id)}
                        type="button"
                      >
                        <House className="size-4 shrink-0 text-muted" />
                        <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                          <Trans>Home</Trans>
                        </p>
                        <Plus className="size-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    ) : null}
                    {projects.map((project) => (
                      <button
                        key={project.id}
                        className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-[var(--row-hover)]"
                        onClick={() => openDraft(project.id)}
                        type="button"
                      >
                        <FolderOpen className="size-4 shrink-0 text-muted" />
                        <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                          {project.name}
                        </p>
                        <Plus className="size-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}

              {recentThreads.length > 0 ? (
                <section>
                  <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    <Trans>Recent threads</Trans>
                  </h2>
                  <div className="flex flex-col gap-1">
                    {recentThreads.map((thread) => {
                      const project = isHomeProjectId(thread.projectId)
                        ? homeProject
                        : projects.find((p) => p.id === thread.projectId);
                      return (
                        <button
                          key={thread.id}
                          className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-[var(--row-hover)]"
                          onClick={() => openThread(thread.id)}
                          type="button"
                        >
                          <ThreadProviderIcon thread={thread} className="size-4 shrink-0" />
                          <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                            {thread.title}
                          </p>
                          {project ? (
                            <span className="ml-3 shrink-0 text-xs text-muted">{project.name}</span>
                          ) : null}
                          <RelativeTime
                            iso={thread.updatedAt}
                            className="ml-3 w-[3ch] shrink-0 text-right font-mono text-xs tabular-nums text-muted"
                          />
                          <ArrowRight className="size-3.5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      );
                    })}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
