import { join } from "node:path";
import { expect, it } from "vitest";
import { isDirectory, isEnoent } from "../fileSystem.js";

it("区分目录、普通文件和缺失路径", async () => {
  expect(await isDirectory(import.meta.dirname)).toBe(true);
  expect(await isDirectory(import.meta.filename)).toBe(false);
  expect(await isDirectory(join(import.meta.dirname, "missing-directory"))).toBe(false);
});

it("只有 ENOENT 表示路径缺失", async () => {
  expect(isEnoent({ code: "EACCES" })).toBe(false);
  await expect(isDirectory("bad\0path")).rejects.toMatchObject({ code: "ERR_INVALID_ARG_VALUE" });
});
