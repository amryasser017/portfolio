# Amr Yasser: portfolio

One-page portfolio with a private admin panel. React, Vite and Firebase, hosted on Vercel.

```bash
npm install
npm run dev
```

Without Firebase settings the site shows `src/data/seed.json` and `/admin` is off. To connect it, follow [SETUP.md](SETUP.md).

| Folder | Responsibility |
|---|---|
| `src/pages` | Home, Admin, NotFound |
| `src/components` | Public sections. They receive data as props and never fetch. |
| `src/admin` | Admin panels and forms |
| `src/services` | The only code that reads or writes Firebase |
| `src/hooks` | Connects services to pages (`useContent`, `useUser`) |
| `src/lib` | Firebase start-up, validation, formatting |
| `src/data` | Seed content, also the fallback if the database is unreachable |
| `firestore.rules` | Who may read and write. This is the real security. |
