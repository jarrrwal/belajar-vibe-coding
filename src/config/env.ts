const rawPort = Number(process.env.PORT ?? 3000);

export const env = {
  port: Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 3000,
  databaseUrl: process.env.DATABASE_URL?.trim() || "",
};
