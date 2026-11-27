import fs from "node:fs"

const files = [
  "app/ceny/page.tsx",
  "app/raboty/page.tsx",
  "app/uslugi/page.tsx",
  "app/o-nas/page.tsx",
  "app/garantiya/page.tsx",
  "app/etapy/page.tsx",
  "app/faq/page.tsx",
  "app/statyi/page.tsx",
  "app/politika-konfidencialnosti/page.tsx",
  "app/publichnaya-oferta/page.tsx",
  "app/uslugi/pokraska/page.tsx",
  "app/uslugi/otdelka/page.tsx",
  "app/uslugi/hudozhestvennaya/page.tsx",
]

for (const file of files) {
  let src = fs.readFileSync(file, "utf8")
  if (!src.includes('import { site } from "@/lib/site"')) {
    console.log("skip", file)
    continue
  }
  const without = src.replace(/import \{ site \} from "@\/lib\/site"\n/, "")
  if (/\bsite\b/.test(without)) {
    console.log("keep", file)
    continue
  }
  fs.writeFileSync(file, without)
  console.log("removed", file)
}
