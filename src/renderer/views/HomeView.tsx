import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  House,
  Plus,
  RefreshCw,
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
