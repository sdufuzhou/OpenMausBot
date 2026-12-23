import { chmod, lstat, readdir } from "node:fs/promises";
import path from "node:path";

async function maybeDirectory(directory) {
  try {
    const details = await lstat(directory);
    return details.isDirectory() && !details.isSymbolicLink();
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}

export default async function afterPack(context) {
  const resources = context.packager?.getResourcesDir?.(context.appOutDir) ?? path.join(context.appOutDir, "resources");
  const cua = path.join(resources, "cua-linux-x64");
  if (!(await maybeDirectory(cua))) return;

  const licenses = path.join(cua, "licenses");
  await chmod(cua, 0o755);
  if (await maybeDirectory(licenses)) {
    await chmod(licenses, 0o755);
    for (const name of await readdir(licenses)) await chmod(path.join(licenses, name), 0o644);
  }
  await chmod(path.join(cua, "release.json"), 0o644);
  await chmod(path.join(cua, "cua-driver"), 0o755);
  await chmod(path.join(cua, "cua-cursor-theme"), 0o755);
}
