// Execute Vite dev server with all required permissions
const args = [
  "--allow-env",
  "--allow-read",
  "--allow-write",
  "--allow-ffi",
  "--allow-run",
  "--allow-sys",
  "--allow-net",
  "npm:vite",
];
console.log(`deno ${args.join(" ")}`);
new Deno.Command("deno", {
  args,
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
}).spawn();
