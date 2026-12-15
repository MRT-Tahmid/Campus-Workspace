# AI-Assisted Development Log

Date of AI session: 14 December 2026. Sections marked **[STUDENT]** must be completed by you.

## 1. Task understanding

Extend the earlier Secure Login Portal and Notes application into Campus Workspace: a React SPA (MP5) with
Firebase Authentication and private Firestore notes (MP6), restricted to verified `ac.bd` users, using exactly
one collection, `notes`.

**[STUDENT]** Describe your earlier application and what this version adds to it:

>My earlier application was a Secure Login Portal and Notes application that provided basic user authentication and note management functionality. In this new version, I extended the application into Campus Workspace using React and Vite.

The new version introduces Firebase Authentication with email verification, restricting registration and access to users with an `ac.bd` email address. It also integrates Cloud Firestore to store users' personal notes securely. Each user can create, view, edit, and delete their own notes. The application also includes protected routes, real-time note synchronization, and a responsive user interface.

Overall, this version transforms my previous application into a more complete, secure, and user-friendly campus workspace.

## 2. AI assistance used

An AI assistant (Claude, by Anthropic) read the official guideline and my written requirements, wrote the source
code, ShadCN/ui component files, security rules, tests and documentation, and ran the tests in section 4.

**[STUDENT]** What you changed, checked or asked about yourself:

>I personally reviewed the project requirements and used AI assistance to understand the implementation and development process. I checked the project structure, reviewed the generated React components, and examined how authentication, Firestore operations, and protected routes work.

I also asked questions about the implementation decisions, Firebase configuration, email verification, user authorization, and application security. I reviewed the generated code and documentation to understand how the different components communicate with each other.

My role was not limited to generating code with AI; I also focused on understanding the project requirements, checking the implementation, and preparing to test the application with my own Firebase project.

## 3. Implementation decisions

- Four auth states (`loading`, `unauthenticated`, `unverified`, `authenticated`) so a refresh never redirects early.
- Unverified users see the verification steps on `/login`, so no extra route is needed.
- After verification the ID token is refreshed (`getIdToken(true)`), because security rules read the token.
- Session stored by the Firebase SDK in IndexedDB; the app writes nothing to `localStorage`.
- Notes are queried by `userId` and sorted in the browser, which avoids a composite index.
- `onSnapshot` gives live updates across devices; `getDoc` reads the single note in the View dialog.
- Firebase calls are kept in `services/`, away from page components.
- ShadCN/ui files were added by hand in JavaScript (the ShadCN registry was not reachable from the AI workspace).
- Firebase 12 instead of 13, because Firebase 13 packages ask for Node 24.12+.

## 4. Testing performed (by the AI, in its workspace)

See [TESTING.md](TESTING.md). Authentication was tested on the Firebase Authentication **emulator**. Note screens
were tested with an in-memory stand-in for Firestore. Firestore itself, the security rules and the live
deployment were **not** tested.

**[STUDENT]** Your own tests on the real Firebase project and Vercel site:

>I manually tested the application using my real Firebase project and the deployed Vercel website. The testing was successful, and the main application features worked as expected.

I tested user registration using an `ac.bd` email address, email verification, login, and access to protected routes. I also tested creating, viewing, editing, and deleting notes. Additionally, I checked page refreshing, authentication persistence, and the application's behavior after signing out.

During testing, I encountered and fixed Firebase authorization problems to ensure that authenticated users could properly access the permitted Firestore operations. I also checked that users could only access their own private notes.

After resolving these issues, I repeated the relevant tests and confirmed that the application was functioning correctly on the deployed website.

## 5. One error investigated and fixed

**Symptom:** after signing out from My Notes, the app remembered `/dashboard` as the page to return to.

**Investigation:** recorded every `history.pushState`/`replaceState` call during sign-out. The order was
`/login` → `/dashboard` → `/login` with `from: "/dashboard"`.

**Cause:** the sign-out handler navigated to `/login` while the user was still signed in. The Login page redirects
signed-in users to the dashboard; then sign-out finished and `ProtectedRoute` saved that page.

**Fix:** sign out first and navigate afterwards (`Navbar.jsx`), and do not remember the page after a deliberate
sign-out (`signedOut` in `AuthContext.jsx` and `ProtectedRoute.jsx`).

**Result:** the recorded history now contains only `/login`; all browser tests passed again.

**[STUDENT]** Make sure you can explain this, or add an error you hit yourself during setup:

>One error investigated during development was related to navigation after signing out.

Initially, when a user signed out from the My Notes page, the application incorrectly remembered `/dashboard` as the previous page. The problem occurred because the application navigated to the login page before the Firebase sign-out process had finished.

As a result, the Login page detected that the user was still authenticated and redirected them to the dashboard. This caused incorrect browser navigation history.

The issue was fixed by changing the execution order: the application now completes the sign-out process first and navigates to the login page afterwards. A `signedOut` state was also introduced to prevent the application from remembering the dashboard after an intentional sign-out.

This investigation helped me understand the importance of authentication state management and navigation order in React applications.

## 6. Personal reflection

**[STUDENT]** What you learned, what was difficult, and how you used AI responsibly:

>Through this project, I learned more about React, Firebase Authentication, Cloud Firestore, protected routes, and real-time data synchronization. I also gained a better understanding of how frontend components interact with backend services and how authentication and authorization help protect private user data.

One of the most challenging parts was understanding the authentication flow, especially email verification, token refreshing, and preventing unauthorized access to protected routes. Understanding Firestore security rules and ensuring that users can only access their own notes was another important learning experience.

I used AI as a development assistant to help generate code, understand technical concepts, investigate errors, and review the implementation. However, I understand that AI-generated code should not be accepted blindly. I reviewed the generated code, examined the documentation, and focused on understanding the purpose of the implemented features.

This project improved my practical understanding of full-stack web development and taught me the importance of testing, debugging, security, and responsible use of AI tools.
