# Belajar Vibe Coding — Backend

Fondasi project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.sh/) (`>= 1.x`)
- Server **MySQL** yang aktif

## Setup Awal

1. Install dependency:
   ```bash
   bun install
   ```

2. Salin konfigurasi environment dan sesuaikan kredensial MySQL:
   ```bash
   cp .env.example .env
   ```

3. Generate atau push schema Drizzle ke MySQL:
   ```bash
   # Generate file migrasi SQL
   bun run db:generate

   # Jalankan migrasi ke database
   bun run db:migrate

   # Atau push schema langsung saat development
   bun run db:push
   ```

## Menjalankan Server

```bash
# Mode development (watch)
bun run dev

# Mode production
bun run start
```

## Endpoint Tersedia
- `GET /` — Informasi status aplikasi
- `GET /health` — Health check server dan koneksi MySQL

## Script Lainnya
- `bun run typecheck` — Pemeriksaan tipe TypeScript
- `bun run db:studio` — Membuka Drizzle Studio
