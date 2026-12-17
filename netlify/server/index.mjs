import { access } from "node:fs/promises";

await access(new URL("../../Interstellar-main/dist/.runtime/vendor-map.cjs", import.meta.url));
await import("../../Interstellar-main/src/server.js");
