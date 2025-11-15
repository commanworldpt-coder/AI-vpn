# AI VPN

AI VPN is a Windows desktop VPN client built with Electron, React, Tailwind CSS, and a Node.js/Express backend wrapped around WireGuard.

## Structure

- `src/` — Electron main process, preload, and renderer UI.
- `backend/` — Express API powering AI server selection, connection orchestration, and settings.
- `vpn-config/` — WireGuard configuration templates per region.
- `public/` — Icons and static assets for the installer.

## Development

1. Install dependencies (requires Node 18+):
   ```bash
   npm install
   npm --prefix backend install
   ```
2. Copy `.env.example` to `.env` and adjust values, e.g.
   - `BACKEND_URL=http://localhost:5000/api`
   - `MOCK_WIREGUARD=true` (default; set to `false` only on systems with WireGuard tooling installed)
3. Start everything:
   ```bash
   npm run dev
   ```

## Build

Run `npm run pack` to produce a Windows installer via electron-builder.
