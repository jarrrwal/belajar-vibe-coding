import { Elysia } from "elysia";
import { env } from "./config/env";
import { healthRoutes } from "./routes/health";

export const app = new Elysia()
  .get("/", () => ({
    name: "belajar-vibe-coding",
    status: "running",
  }))
  .use(healthRoutes);

if (import.meta.main) {
  app.listen(env.port);
  console.log(
    `Server running at http://${app.server?.hostname ?? "localhost"}:${app.server?.port ?? env.port}`,
  );
}
