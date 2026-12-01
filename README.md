# CollabSpace — fresh build

A polished collaborative workspace starter with:
- Separate landing page, whiteboard room, and code workspace routes.
- Room links and live presence.
- Shared whiteboard strokes, shared editor text/language, and room chat over Socket.IO.
- Monaco code editor and a server-side Judge0 API proxy.
- Responsive layout for desktop and mobile.

## Requirements
- Node.js 18 or newer
- npm
- Optional: a private/self-hosted Judge0 instance for actual code execution

## Run locally on Windows
1. Extract this ZIP to a folder, for example `D:\\CollabSpace`.
2. Open that folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm.cmd install`.
5. Copy `.env.example` to `.env`.
6. Run `npm.cmd run dev`.
7. Open `http://localhost:5173`.

The Express + Socket.IO server runs on port 4000. Vite serves the frontend on port 5173.

## Routes
- `/` — landing page
- `/room/ROOMCODE?name=YourName` — shared whiteboard + chat
- `/code/ROOMCODE?name=YourName` — dedicated code workspace + chat

Create a room from the landing page. Share the room URL with collaborators. For local testing, collaborators must be able to reach the same server; `localhost` only refers to each person's own computer.

## Enable code execution
This build intentionally does not bundle a public code execution service. Keep Judge0 private while testing. Set `JUDGE0_URL` in `.env` to your self-hosted Judge0 API URL and optionally set `JUDGE0_AUTH_TOKEN`. Restart the server after editing `.env`.

The code workspace uses Judge0 language IDs: JavaScript 63, Python 71, C 50, C++ 54, Java 62. Confirm that your Judge0 deployment has these language versions enabled.

## Important limitations
- Room state is stored in server memory and resets when the server restarts.
- This is a development starter, not production hardened.
- Do not expose the server or Judge0 to the public internet without authentication, rate limiting, resource limits, and security review.
- Shared editor sync broadcasts whole text snapshots; it is not a conflict-free multi-user editing engine. Simultaneous edits may overwrite each other.
- Voice/video, persistent accounts, Firebase authentication, and database storage are not included in this clean first build.


## Deploy on Render

1. Push the contents of this project to a GitHub repository.
2. In Render, choose **New + → Web Service** and connect that GitHub repository.
3. Select the **Node** runtime.
4. Set the build command to `npm install && npm run build`.
5. Set the start command to `npm start`.
6. Deploy. Render will provide a public HTTPS URL for the site.
7. Keep automatic deploys enabled if you want new GitHub pushes to redeploy the site.

The Express server serves the built Vite frontend and the Socket.IO/API endpoints from the same web service.

### Important notes
- GitHub stores the source; Render hosts and runs the application.
- The starter's room state is in memory and is cleared when the server restarts.
- The Judge0 endpoint must be configured separately. A Judge0 service running only on your own laptop is not reachable by the public Render service.
- Do not expose an unprotected code-execution service to the public internet. Configure authentication, resource limits, and network isolation before enabling public code execution.
- Render free web services may sleep when idle, so the first visit after inactivity can take longer.
