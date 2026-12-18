import { type Ref, RefKind, UpstreamState } from "@dummy-git/shared";
import { describe, expect, it } from "vitest";
import { currentSyncTarget } from "../sync.js";

const head = { kind: RefKind.Head, branch: "feature/a", target: "abc" } as const;
const local = { kind: RefKind.LocalBranch, name: head.branch, target: head.target } as const;
const tracked: Ref = {
  ...local,
  upstream: {
    remote: "origin",
    name: "main",
    state: { kind: UpstreamState.Tracking, ahead: 1, behind: 2 },
  },
};

describe("Commit 同步按钮", () => {
  it("按 HEAD 分支名选择，忽略指向同一提交的其他分支", () => {
    expect(currentSyncTarget([head, { ...local, name: "main" }, tracked])).toEqual({
      branch: head.branch,
      canUpdate: true,
    });
  });

  it("没有上游或上游已删除时只允许 Push", () => {
    const expected = { branch: head.branch, canUpdate: false };
    expect(currentSyncTarget([head, local])).toEqual(expected);
    expect(
      currentSyncTarget([
        head,
        {
          ...local,
          upstream: { remote: "origin", name: "main", state: { kind: UpstreamState.Gone } },
        },
      ]),
    ).toEqual(expected);
  });

  it("空仓库、分离 HEAD 或当前分支缺失时禁用两个按钮", () => {
    expect(currentSyncTarget([])).toBeUndefined();
    expect(
      currentSyncTarget([{ kind: RefKind.Head, target: head.target }, tracked]),
    ).toBeUndefined();
    expect(currentSyncTarget([head])).toBeUndefined();
  });
});
