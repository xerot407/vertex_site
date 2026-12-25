import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const splitModules = path.resolve(dir, "..", "modules");

// Local setup: node_modules and .next live in ../modules (outside the repo folder).
// A normal clone of this repo has node_modules inside the project, so it uses
// the standard Next.js layout.
const usesSplitLayout = fs.existsSync(
  path.join(splitModules, "node_modules", "next", "package.json"),
);

/** @type {import('next').NextConfig} */
const nextConfig = usesSplitLayout
  ? {
      turbopack: {
        root: path.resolve(dir, ".."),
      },
      distDir: "../modules/.next",
    }
  : {};

export default nextConfig;
