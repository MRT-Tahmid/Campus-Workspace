# MP5 and MP6 checklist

**Tested** = run during development. **Code ready** = implemented but needs your Firebase/Vercel to confirm.

## MP5 (8 marks)

| Requirement | Where | Status |
|---|---|---|
| Vite + React setup | `vite.config.js` | Tested |
| Routes `/`, `/login`, `/register`, `/dashboard`, `/notes`, fallback | `App.jsx` | Tested |
| Shared layout and reusable components | `components/` | Tested |
| Props, event handlers, state | `NoteCard`, `NoteForm`, `Notes.jsx` | Tested |
| 3+ ShadCN/ui components | `components/ui/` (11) | Tested |
| Active page indication | `NavItem.jsx` | Tested |
| Mobile and desktop | Tailwind breakpoints | Tested at 375 px and 1280 px |
| Deploy and verify routes | `vercel.json` | **You: deploy** |

## MP6 (8 marks)

| Requirement | Where | Status |
|---|---|---|
| Firebase Web SDK configuration | `firebase/firebase.js` | Tested with emulator |
| Register/login, `ac.bd` only | `validation.js`, `authService.js` | Tested with emulator |
| Verification email; verified users only | `authService.js`, `ProtectedRoute.jsx` | Tested with emulator |
| Persistent auth state | `AuthContext.jsx` | Tested with emulator |
| Protected routes and sign-out | `ProtectedRoute.jsx`, `Navbar.jsx` | Tested with emulator |
| One collection, four fields | `noteService.js` | Code ready |
| Create, list, edit, delete own notes | `noteService.js`, `Notes.jsx` | UI tested; Firestore **code ready** |
| Security rules (auth, verified, domain, owner) | `firestore.rules` | Code ready; **you: publish and test** |
| Environment variables, `.env.example`, `.gitignore` | root | Done |
| Deploy and test live | README | **You** |

## Submission

- [ ] GitHub repository URL
- [ ] Live URL
- [ ] ZIP of source (provided; make a new one if you change code)
- [x] README.md
- [ ] AI_DEVELOPMENT_LOG.md (fill the STUDENT sections)
