import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// In `npm run dev`, serve /api/contact with the same handler Vercel runs in production.
function devApi(env) {
  return {
    name: "dev-api",
    configureServer(server) {
      Object.assign(process.env, env);
      server.middlewares.use("/api/contact", async (req, res) => {
        if (req.method !== "POST") return void (res.statusCode = 405, res.end());
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const { POST } = await server.ssrLoadModule("/api/contact.js");
        const out = await POST(new Request("http://localhost/api/contact", { method: "POST", body: Buffer.concat(chunks) }));
        res.statusCode = out.status;
        res.setHeader("Content-Type", "application/json");
        res.end(await out.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), devApi(loadEnv(mode, process.cwd(), ""))],
}));
