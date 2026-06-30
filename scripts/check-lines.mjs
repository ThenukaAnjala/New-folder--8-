import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const maximumLines = 150;
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);
const ignoredDirectories = new Set(["node_modules", ".next", "dist", "build", "coverage"]);

const getFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        return ignoredDirectories.has(entry.name) ? [] : getFiles(path);
      }
      return sourceExtensions.has(entry.name.slice(entry.name.lastIndexOf("."))) ? [path] : [];
    }),
  );
  return nested.flat();
};

const files = await getFiles(root);
const violations = [];

for (const file of files) {
  const content = await readFile(file, "utf8");
  const lines = content.split(/\r?\n/).length;
  if (lines > maximumLines) violations.push(`${relative(root, file)}: ${lines} lines`);
}

if (violations.length) {
  console.error(`Source files may not exceed ${maximumLines} lines:\n${violations.join("\n")}`);
  process.exit(1);
}

console.log(`Line-limit check passed (${files.length} source files checked).`);
