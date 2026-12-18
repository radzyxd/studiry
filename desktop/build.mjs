import { build } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

// Use the verified Electron download for both development and Windows packaging.
createRequire(import.meta.url)("electron");

const outdir = "dist/desktop";
const { version } = JSON.parse(await readFile("package.json", "utf8"));
const notices = await Promise.all(["@fontsource-variable/inter", "lucide-react", "react", "react-dom", "zod"]
  .map(async name => name + "\n\n" + await readFile(`node_modules/${name}/LICENSE`, "utf8")));
await mkdir(outdir, { recursive: true });
await Promise.all([
  writeFile(`${outdir}/NOTICE.txt`, notices.join("\n\n")),
  writeFile(`${outdir}/package.json`, JSON.stringify({
    name: "studiry", productName: "Studiry", version, main: "main.cjs",
    description: "Studiry desktop workspace for tutors", author: "Studiry", private: true,
  }, null, 2)),
  copyFile("ui/index.html", `${outdir}/index.html`),
  copyFile("ui/study.png", `${outdir}/study.png`),
  ...["cyrillic", "latin"].map(script => copyFile(
    `node_modules/@fontsource-variable/inter/files/inter-${script}-wght-normal.woff2`,
    `${outdir}/${script}.woff2`,
  )),
  build({
    entryPoints: ["main.ts", "preload.ts"],
    bundle: true, outdir, platform: "node", format: "cjs", external: ["electron"],
    target: "node24", outExtension: { ".js": ".cjs" },
  }),
  build({
    entryPoints: ["ui/app.tsx"], bundle: true, outdir, minify: true,
    platform: "browser", target: "es2022", jsx: "automatic", external: ["*.woff2"],
    define: { "process.env.NODE_ENV": '"production"' },
  }),
]);
