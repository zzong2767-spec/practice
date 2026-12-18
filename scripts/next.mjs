// Windows 스마트 앱 컨트롤이 Next.js의 네이티브 SWC(next-swc.win32-x64-msvc.node)를 막기 때문에
// Windows에서는 WASM 버전 SWC + webpack으로 실행한다. (Vercel 같은 Linux 환경에서는 원래 방식 그대로)
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const env = { ...process.env };

if (process.platform === "win32") {
  env.NEXT_TEST_WASM_DIR = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  env.TAILWIND_POSTCSS = "1";
  if (["dev", "build"].includes(args[0]) && !args.includes("--webpack")) args.push("--webpack");
}

const nextBin = require.resolve("next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, ...args], { stdio: "inherit", env });
child.on("exit", (code) => process.exit(code ?? 0));
