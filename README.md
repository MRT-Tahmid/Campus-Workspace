# Campus Workspace

A university notes workspace for students with an institutional `ac.bd` email address.
CSE-2340 Software Development I, Mini Projects 5 and 6 (IIUC, Department of CSE). It continues the earlier
Secure Login Portal and Notes application: the same authentication and personal-notes idea, rebuilt as a React SPA.

**Live site:** https://campus-workspace-tau.vercel.app/

## Features

- Landing page, registration, login and a 404 page
- Registration limited to `ac.bd` and its subdomains, with compulsory email verification
- Resend verification email and "I have verified" refresh
- Session survives browser refresh; working sign-out
- Protected dashboard (welcome message, email, note count, recent notes, quick "New note")
- Notes: create, list, view, edit, delete with confirmation, success and error messages
- Responsive layout with ShadCN/ui components

## Technology stack

React 19, Vite 8, JavaScript, React Router DOM 7, Tailwind CSS 4, ShadCN/ui (Radix UI), Lucide icons,
Firebase 12 (Authentication and Cloud Firestore), Vercel.

ShadCN/ui components used: Button, Card, Input, Label, Textarea, Dialog, Alert Dialog, Alert, Dropdown Menu,
Skeleton, Separator. Their source lives in `src/components/ui/`.

## Project structure

```text
src/
  components/
    ui/        ShadCN/ui components
    layout/    AppLayout, Navbar, NavItem, UserMenu, Footer, PageHeading, Feedback ...
    auth/      AuthCard, FormField, PasswordInput, VerifyEmailPanel, SetupNotice
    notes/     NoteCard, NoteForm, NoteViewDialog, DeleteNoteDialog, SummaryCard, EmptyNotes
  pages/       Home, Login, Register, Dashboard, Notes, NotFound
  context/     AuthContext (who is signed in)
  hooks/       useAuth, useNotes
  firebase/    firebase.js (initialisation)
  services/    authService, noteService (all Firebase calls)
  routes/      ProtectedRoute
  lib/         validation, error messages, date format, cn()
tests/         validation tests, Firestore rules tests
firestore.rules   vercel.json   firebase.json   .env.example
```

| Route | Access | Page |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Login and email-verification steps |
| `/register` | Public | Registration |
| `/dashboard` | Protected | Dashboard |
| `/notes` | Protected | Notes |
| `*` | Public | Not found |

## Installation

Requires Node.js 22.12 or newer (20.19+ also works).

```bash
npm install
cp .env.example .env.local     # Windows PowerShell: copy .env.example .env.local
# fill in .env.local, then
npm run dev                    # http://localhost:5173
```

## Firebase setup

Menu names in the Firebase Console can change slightly.

1. At <https://console.firebase.google.com> create a project (the free Spark plan is enough).
2. **Authentication** → Get started → Sign-in method → enable **Email/Password**.
3. **Email verification:** the app sends it automatically. Under Authentication → Templates →
   *Email address verification* you can set the sender name. Keep your deployed domain listed under
   Authentication → Settings → Authorized domains.
4. **Firestore Database** → Create database → **production mode**. Keep the default database ID `(default)`.
   A nearby location such as `asia-south1` is a good choice.
5. **Project settings** → Your apps → add a **Web** app and copy its configuration.
6. Publish the security rules (below).

### Environment variables

Put these in `.env.local` (never commit it) and restart `npm run dev`:

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

`VITE_` values are included in the built JavaScript. That is normal for a Firebase web app: they identify the
project, and the data is protected by Authentication and Security Rules.

## Firestore data

One collection, `notes`. No indexes need to be created.

| Field | Type | Notes |
|---|---|---|
| `title` | string | 1–120 characters |
| `content` | string | 1–5000 characters |
| `userId` | string | Firebase Authentication UID of the owner |
| `createdAt` | timestamp | `serverTimestamp()`, never changed |

## Security rules

The complete rules are in [`firestore.rules`](firestore.rules). Every operation requires a signed-in user with a
verified `ac.bd` email who owns the note. Creates and updates must contain exactly the four fields with valid
types, and `userId` and `createdAt` cannot be changed.

Publish them in one of two ways:

- **Console:** Firestore Database → Rules → replace everything with the file's contents → **Publish**.
- **CLI:**
  ```bash
  npx firebase-tools@15 login
  npx firebase-tools@15 deploy --only firestore:rules --project YOUR_PROJECT_ID
  ```

## Testing

```bash
npm test             # validation tests
npm run test:rules   # security rules tests (needs Java 21+; downloads the Firestore emulator)
```

### Testing without a Firebase project

1. Put these in `.env.local`:
   ```
   VITE_FIREBASE_API_KEY=demo-key
   VITE_FIREBASE_AUTH_DOMAIN=demo-campus.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=demo-campus
   VITE_FIREBASE_APP_ID=1:1:web:1
   VITE_USE_FIREBASE_EMULATORS=true
   ```
2. Terminal 1: `npm run emulators` (Java 21+). Terminal 2: `npm run dev`.
3. Register any `...@iiuc.ac.bd` address. No email is sent; the emulator prints the verification link in terminal 1.

## Build

```bash
npm run build      # output in dist/
npm run preview    # serve the build locally
```

## Deployment (Vercel)

1. Push the project to GitHub:
   ```bash
   git init
   git add .
   git status            # check that no .env file is listed except .env.example
   git commit -m "Campus Workspace"
   git branch -M main
   git remote add origin https://github.com/YOUR_NAME/campus-workspace.git
   git push -u origin main
   ```
2. At <https://vercel.com> choose **Add New → Project**, import the repository (framework preset: **Vite**).
3. Add the six `VITE_FIREBASE_*` variables under **Environment Variables**, then **Deploy**.
   If you change a variable later, redeploy.
4. In Firebase, add the Vercel domain under Authentication → Settings → Authorized domains.
5. `vercel.json` rewrites every path to `index.html`, so refreshing `/dashboard` or `/notes` works.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| "Firebase is not configured" | `.env.local` missing or incomplete, or server not restarted |
| "Email/password sign-in is not enabled" | Step 2 above |
| "Permission denied" on notes | Rules not published, or email not verified |
| Saving never finishes | Firestore database not created, or no internet |
| No verification email | Check spam/quarantine; university mail filters may delay it |

## Known limitations

- `npm audit` reports high-severity advisories in `@grpc/grpc-js`, a Node.js dependency of the Firebase 12
  Firestore package. The advisories concern gRPC servers and certificates; the browser build does not use gRPC.
  The offered fix is Firebase 13, whose packages ask for Node 24.12+.
- No password reset and no offline mode (not required by the guideline).

## About the developer

**Mohammad Muhaiminur Rahman** (Tahmid)
BSc in Computer Science and Engineering, International Islamic University Chittagong (IIUC).
This is my personal mini project for the CSE-2340 (Software Development I) course.

## Contact

- Email: <muhaiminur.rahman2005@gmail.com>
- GitHub: <https://github.com/MRT-Tahmid>
