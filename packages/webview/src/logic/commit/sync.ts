import { type Ref, RefKind, UpstreamState } from "@dummy-git/shared";

/** 当前分支可打开 Push 对话框，只有上游仍在时才能 Update。 */
export function currentSyncTarget(refs: readonly Ref[]) {
  const branch = refs.find((ref) => ref.kind === RefKind.Head)?.branch;
  if (branch === undefined) return undefined;
  const local = refs.find((ref) => ref.kind === RefKind.LocalBranch && ref.name === branch);
  if (local?.kind !== RefKind.LocalBranch) return undefined;
  return { branch, canUpdate: local.upstream?.state.kind === UpstreamState.Tracking };
}
