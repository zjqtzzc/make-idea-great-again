import { DiffOpenMode, DiffSideKind } from "@dummy-git/shared";
import { expect, it, vi } from "vitest";
import { Client } from "../../client.js";
import { openWorkingDiff } from "../openWorkingDiff.js";
import { WorkingStatus } from "../workingChanges.js";

const files = [{ path: "new", oldPath: "old", status: WorkingStatus.Renamed }];

it.each([DiffOpenMode.Open, DiffOpenMode.Follow])(
  "按指定仓库和模式打开改名文件 %s",
  async (mode) => {
    const client = new Client({ post: vi.fn() }, "test");
    const request = vi.spyOn(client, "request").mockResolvedValue(null);
    await openWorkingDiff(client, "/repo-b", "abc", files, "new", mode);
    expect(request).toHaveBeenCalledWith("openDiff", {
      repo: "/repo-b",
      left: { kind: DiffSideKind.Revision, hash: "abc", path: "old" },
      right: { kind: DiffSideKind.WorkingTree, path: "new" },
      mode,
    });
  },
);

it("仓库未就绪或文件行失效时不发请求", async () => {
  const post = vi.fn();
  const client = new Client({ post }, "test");
  await openWorkingDiff(client, undefined, "abc", files, "new", DiffOpenMode.Open);
  await openWorkingDiff(client, "/repo", "abc", files, "gone", DiffOpenMode.Open);
  expect(post).not.toHaveBeenCalled();
});
