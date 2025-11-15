# Testing Strategy

## Automated
- `npm run test` — Runs Vitest unit tests for the renderer UI.
- `npm --prefix backend run test` — Executes Node test coverage for backend services.

## Manual QA Checklist
1. Launch backend API (`npm --prefix backend run start`) and Electron shell (`npm run dev`).
2. Validate AI server selection updates ping/load values.
3. Confirm connect/disconnect workflow and tray shortcuts.
4. Disconnect network to trigger kill switch and ensure firewall rule state toggles back after reconnect.
5. Verify stats panel updates throughput and timer while connected.
6. Toggle settings (auto-start, AI routing, kill switch) and ensure persistence by restarting app.
7. Test Windows installer produced via `npm run pack` on Windows 10 and 11.
