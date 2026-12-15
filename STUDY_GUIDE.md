# Evaluation study guide

## Build phases

1. **Setup:** Vite, React, Tailwind, ShadCN/ui.
2. **Routing and layout (MP5):** routes in `App.jsx`, `AppLayout` with `<Outlet />`.
3. **Pages and components (MP5):** forms, cards, dialogs.
4. **Authentication (MP6):** `authService` → `AuthContext` → `ProtectedRoute`.
5. **Notes (MP6):** `noteService` → `useNotes` → pages.
6. **Security and testing:** `firestore.rules`, tests, documentation.

## Questions you should be able to answer

**What is an SPA?** One HTML page; React Router swaps components when the URL changes, without reloading.

**How does the layout work?** `AppLayout` is a parent route. The matched child page renders at `<Outlet />`.

**How is the active link shown?** `NavLink` gives `isActive` and sets `aria-current="page"`.

**Props vs state?** Props come from the parent (`NoteCard` gets `note`, `onEdit`). State belongs to a component
and re-renders it when changed (`Notes.jsx` keeps which dialog is open).

**Why Context?** Navbar, routes and pages all need the user; Context avoids passing it through every level.

**What does `useEffect` return here?** A cleanup that unsubscribes the Firebase listener.

**Why a loading state?** On refresh Firebase needs a moment to restore the session. Without it, a signed-in user
would be sent to `/login`.

**Registration flow?** Validate → `createUserWithEmailAndPassword` → `sendEmailVerification` → status is
`unverified` → user clicks the link → `reload()` → `getIdToken(true)` → `authenticated`.

**Why `getIdToken(true)`?** `reload()` updates the user object, but the old token still says
`email_verified: false`, and Firestore rules read the token.

**Is frontend validation enough?** No. Anyone can call Firebase directly. The rules enforce verified `ac.bd`
email and ownership on the server. (A non-`ac.bd` account could be created by calling Firebase Authentication
directly, but it cannot read or write any note.)

**Why does the query need `where('userId', '==', uid)`?** Rules are not filters: Firestore rejects a query that
could return documents the user may not read.

**`resource.data` vs `request.resource.data`?** The stored document vs the document as it would be after the write.

**Why `serverTimestamp()`?** The server sets the time, so a wrong device clock cannot. The rule checks
`createdAt == request.time`.

**How is `createdAt` preserved on edit?** `updateDoc` sends only `title` and `content`, and the rule rejects a change.

**Why is the Firebase API key in the frontend acceptable?** It identifies the project; it does not grant access
to data. Rules do.
