<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Design system

Before building or changing any UI, read [DESIGN.md](DESIGN.md). It defines the design philosophy, what each colour token is for, typography, components, motion and logo usage. Token values live only in `src/app/globals.css`; never hardcode colours or fonts in components.

# Firebase data

dgputt-web reads the same Firebase projects as the dgputt app (prod `dgputt-e5c4f`, dev `dgputt-dev`). The rules, Cloud Functions and data model are owned by the app repo: see `docs/BACKEND.md` in [FFD700AS/dgputt-app](https://github.com/FFD700AS/dgputt-app). Never edit rules in the Firebase console, and never change them from this repo.

- **The website only reads.** Today it reads `_leagues/{id}`, `_leagues/{id}/events/{eventId}`, `_leaguesData` and the signed-in user's `_users/{uid}/favouriteLeagues`. Anything that writes data belongs in the app or in a Cloud Function in the app repo.
- **The browser is not trusted.** Firebase rules decide what can be read; do not rely on hiding data in the UI. If a page needs data the rules do not allow, change the rules and their tests in the app repo first.
- **Read narrowly.** Read a league or event by id, never a whole node like `_users` or `_leagues`.
- **Data the website must not use:**
  - PINs (`pin` on leagues and events) - they are moving to `_pinSecrets`, readable only by admins. Never show or depend on them.
  - E-mail addresses - they live in `_usersPrivate`, readable only by the user and admins.
  - The signed-in user's own Firebase Auth e-mail is fine to show to that user.
- **Ratings** are computed by Cloud Functions in the app repo (`functions/helpers/rating`). The rating guide (`src/app/(pages)/guide/rating-calculation.tsx`) describes that maths; if the app changes it, update the guide.
- **Test against dev first.** The dev Firebase config (`NEXT_PUBLIC_FIREBASE_DEV_*`) points to `dgputt-dev`.
