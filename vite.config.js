import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Sandbox-ready: bind 0.0.0.0:$PORT (so e2b's port proxy can reach it) and
// accept the proxied host header (e.g. 3000-<id>.e2b.app).
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: Number(process.env.PORT) || 3000,
    strictPort: false,
    allowedHosts: true,
  },
});
