# TinyWrap

TinyWrap is a modern URL shortener built with React and Vite. It lets users shorten long URLs, copy the generated links, download a QR code, and track recent shortened links from the dashboard.

## Features

- Dark-first professional UI with a light/dark theme toggle
- Shorten long URLs into compact links, with live URL validation
- Custom aliases with real-time availability checks
- Optional titles, tags and expiry dates per link
- Bulk shortening (up to 50 URLs) with CSV export
- Styled QR codes (color presets, custom color, size, error correction) with PNG download/copy
- One-click sharing (copy, native share, X, LinkedIn, WhatsApp, email) and copy history
- Dashboard with stat cards, click timeline and top links
- Link management: search, status filter, sorting, pagination, selection, bulk delete, edit, pause, import/export (JSON)
- Analytics page: totals, unique visitors, device/browser/referrer/country breakdowns and top visitors
- User authentication flow with login, signup and password reset (email link, 1-hour expiry)
- Security hardening: helmet headers, rate limiting, input validation, CSP/security headers on the frontend
- Redirect shortened URLs to their original destinations, with friendly expired/disabled/not-found states

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios
- Sonner notifications

## Prerequisites

Before running the app, make sure you have:

- Node.js 18 or newer
- npm
- A working TinyWrap backend API running locally or remotely

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/tejvir21/url-shortner.git
   ```

2. Move into the project directory:

   ```bash
   cd url-shortner
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create your environment file:

   ```bash
   copy env.example .env
   ```

   On macOS/Linux:

   ```bash
   cp env.example .env
   ```

5. Update the environment values in `.env`:
   ```env
   VITE_SERVER_URL=http://localhost:3000/
   VITE_CLIENT_URL=http://localhost:5173/
   ```
   Replace the URLs if your backend runs on a different port or domain.

## Run the app

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Project structure

```text
src/
  components/
  pages/
  App.jsx
  main.jsx
```

## Notes

This frontend expects the TinyWrap backend API (`url-shortener-server`), which exposes:

- `POST /api/url/shorten` — create a short link (optional `alias`, `title`, `tags`, `expiresAt`)
- `POST /api/url/bulk-shorten` — shorten up to 50 URLs at once
- `GET /api/url/` — paginated, searchable/filterable link list (`search`, `status`, `sort`, `page`, `limit`, `tag`)
- `GET /api/url/overview` — dashboard stats, timeline, devices, referrers, top/recent links
- `GET /api/url/analytics/:id` — per-link analytics (timeline, devices, browsers, referrers, countries, visitors)
- `GET /api/url/check-alias/:alias` — custom alias availability
- `PATCH /api/url/update` — edit title/tags/expiry/active state
- `POST /api/url/delete` / `POST /api/url/bulk-delete` — delete one or many links
- `GET /api/url/export` — export all links as JSON
- `GET /:shortId` — resolve a short link (records click analytics)
- `POST /api/auth/user/forgot-password` / `POST /api/auth/user/reset-password` — password reset via emailed token (requires `EMAIL_USER`/`EMAIL_PASS` on the backend)

If your backend is not running, the app will not be able to generate or fetch short URLs.

## Contributing

Contributions are welcome. Feel free to open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact

For any inquiries, visit [MY Portfolio](https://tejvir-portfolio.vercel.app/).
