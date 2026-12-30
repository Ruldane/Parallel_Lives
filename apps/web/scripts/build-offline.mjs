// One HTML file with the code, the styles and the fonts inside. It opens from a disk, without a server.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

const read = (path) => readFileSync(path, "utf8");
const { dependencies } = JSON.parse(read("package.json"));

const result = await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  minify: true,
  write: false,
  outfile: "dist-offline/app.js",
  jsx: "automatic",
  loader: { ".woff2": "dataurl", ".woff": "empty" },
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"', __OFFLINE__: "true" },
});
const output = (extension) => result.outputFiles.find((file) => file.path.endsWith(extension)).text;

const licenses = Object.keys(dependencies)
  .map((name) => `${name}\n${read(`node_modules/${name}/LICENSE`)}`)
  .join("\n")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;");

const html = read("index.html")
  .replace("</head>", () => `<style>${output(".css")}</style></head>`)
  .replace(/<script.*<\/script>/, () => `<script>${output(".js").replaceAll("</script", "<\\/script")}</script>`)
  .replace("</body>", () => `<template id="licenses">${licenses}</template></body>`);

mkdirSync("dist-offline", { recursive: true });
writeFileSync("dist-offline/index.html", html);
