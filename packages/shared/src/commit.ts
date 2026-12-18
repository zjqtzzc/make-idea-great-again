/** Git 署名及其时间。 */
export interface Signature {
  readonly name: string;
  /** 邮箱可以为空字符串。 */
  readonly email: string;
  /** Unix 时间戳，单位为秒。 */
  readonly at: number;
}

export interface Commit {
  readonly hash: string;
  /** 按 Git 记录顺序排列的父提交哈希。根提交的父列表为空。 */
  readonly parents: readonly string[];
  readonly author: Signature;
  readonly committer: Signature;
  /** 提交说明全文（%B），保留换行和结尾空白。 */
  readonly message: string;
}

/** 提交图的节点及其父子关系。 */
export interface CommitSkeleton {
  readonly hash: string;
  /** 与 `Commit.parents` 同义。 */
  readonly parents: readonly string[];
  /** 提交时间（%ct），Unix 时间戳，单位为秒。 */
  readonly at: number;
}

/** 两种排序均保证父提交排在子提交之后。 */
export enum CommitOrder {
  /** 按提交时间排序。 */
  Date = "date",
  /** 拓扑排序，保持同一分支的历史连续。 */
  Topo = "topo",
}
