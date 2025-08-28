import { serveDir } from "jsr:@std/http/file-server";

const port = 80;
const fsRoot = "./client/dist";

Deno.serve({ port }, (req) => serveDir(req, { fsRoot, urlRoot: "" }));
