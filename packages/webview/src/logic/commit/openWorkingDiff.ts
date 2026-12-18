import type { DiffOpenMode } from "@dummy-git/shared";
import { type Client, report } from "../client.js";
import { type WorkingFile, workingDiffSides } from "./workingChanges.js";

export async function openWorkingDiff(
  client: Client,
  repo: string | undefined,
  head: string | undefined,
  files: readonly WorkingFile[],
  path: string,
  mode: DiffOpenMode,
): Promise<void> {
  if (repo === undefined) return;
  const file = files.find((candidate) => candidate.path === path);
  if (file === undefined) return;
  const { left, right } = workingDiffSides(head, file);
  try {
    await client.request("openDiff", { repo, left, right, mode });
  } catch (cause) {
    report(cause);
  }
}
