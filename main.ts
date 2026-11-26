// Miso the cat answers her own phone: one smug little greeting, no apologies.
// Writes the greeting to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
const greeting =
  "Hi, you've reached Miso. I'm busy knocking your favorite mug off the table, so leave a message. I'll ignore it at 4 a.m.";
await Deno.mkdir(outDir, { recursive: true });
await Deno.writeTextFile(`${outDir}/entry.txt`, greeting);
console.log(`wrote ${greeting.length} chars to ${outDir}/entry.txt`);
