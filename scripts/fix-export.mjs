// Next 16.4's static export writes route-segment prefetch files as
//   out/about/__next.about/__PAGE__.txt
// but the client requests
//   out/about/__next.about.__PAGE__.txt
// Copy each one to the flat name so prefetching works on plain static hosts.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of readdirSync(full)) {
        if (file.endsWith(".txt")) copyFileSync(join(full, file), join(dir, `${name}.${file}`));
      }
    }
    walk(full);
  }
}

walk("out");
