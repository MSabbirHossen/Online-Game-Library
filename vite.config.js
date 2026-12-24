import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const REQUIRED = ["VITE_apiKey", "VITE_authDomain", "VITE_projectId", "VITE_appId"];

export default defineConfig(({ command, mode }) => {
  if (command === "build") {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    const missing = REQUIRED.filter((key) => !env[key] || env[key].startsWith("your_"));
    if (missing.length) {
      throw new Error(`Missing ${missing.join(", ")}. Copy .env.example to .env.local and fill it in.`);
    }
  }

  return {
    plugins: [react(), tailwindcss()],
    test: { environment: "jsdom", include: ["src/**/*.test.{js,jsx}"] },
  };
});
