# Release Checklist

1. Update version in `package.json` and `backend/package.json`.
2. Run `npm run lint` and `npm run test`.
3. Build and package using `npm run pack` (requires code signing env vars if available).
4. Verify installer on clean Windows 10 and 11 virtual machines.
5. Publish artifact produced in `dist/` and update changelog.
6. Tag release: `git tag vX.Y.Z && git push origin vX.Y.Z`.
