# Testing report (14 December 2026)

## Performed

| Test | How | Result |
|---|---|---|
| Production build | `npm run build` | Passed |
| Email domain, password and note validation; rules pattern agrees with frontend | `npm test` (4 tests) | Passed |
| Public routes, 404, active navigation | Browser, Auth emulator | Passed |
| Signed-out redirect from `/dashboard`, `/notes` | Browser, Auth emulator | Passed |
| gmail rejected, weak and mismatched passwords, show password | Browser, Auth emulator | Passed |
| Registration sends verification email (captured by emulator) | Browser, Auth emulator | Passed |
| Unverified user blocked; resend and refresh | Browser, Auth emulator | Passed |
| Verified user enters workspace | Browser, Auth emulator | Passed |
| Refresh keeps session; `localStorage` empty | Browser, Auth emulator | Passed |
| Sign-out, then private pages closed | Browser, Auth emulator | Passed |
| Wrong password and non-`ac.bd` login rejected; return to requested page | Browser, Auth emulator | Passed |
| Note create, view, edit, cancel delete, delete | Browser, **in-memory stand-in** | Passed (UI only) |
| Dashboard data, quick action, 375 px layout, mobile menu | Browser, **in-memory stand-in** | Passed (UI only) |
| Direct load and refresh of routes, unconfigured build | `npm run preview` | Passed |

## Not performed (needs your Firebase project or a machine with the Firestore emulator)

Tick each only after you have done it yourself.

- [ ] `npm run test:rules` passes (written and syntax-checked, **never run**)
- [ ] Rules published
- [ ] Real verification email arrives at your ac.bd address
- [ ] Note create, list, view, edit, delete against real Firestore
- [ ] Editing keeps the original `createdAt` (check in the Console)
- [ ] Same notes visible on a second device
- [ ] A second account cannot see the first account's notes
- [ ] Deployed on Vercel; refresh works on `/login`, `/register`, `/dashboard`, `/notes`
- [ ] Register, verify, login, refresh, CRUD and sign-out on the live site
