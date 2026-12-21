# TaskFlow client

The client uses React Router for page navigation and Axios to call the TaskFlow
API. By default, requests go to `http://localhost:5000/api`. Set
`VITE_API_URL` in a local `.env` file if the API is hosted elsewhere.

Run the app from this directory:

```sh
npm run dev
```

The client stores only the JWT in `localStorage`; profile data is fetched from
`GET /api/auth/me`. This keeps credentials out of browser storage, but
`localStorage` is still readable by JavaScript running on the origin. A
cross-site scripting vulnerability could therefore expose the token. Keep
dependencies current, avoid unsafe HTML rendering, and use a strict Content
Security Policy in production. For stronger protection, a backend-managed
HttpOnly, Secure, SameSite cookie can replace browser-readable tokens when the
API is configured for cookie-based authentication.
