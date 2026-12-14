# Chatly — React Live Chat Interface

A responsive WhatsApp-style chat UI built with React functional components and Hooks.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Features

- Contact list with avatars, online indicators and unread badges
- Search contacts by name
- Select conversations and mark them read
- Send messages with Enter or the send button
- Message timestamps and date separators
- Auto-scroll to the latest message
- Persistent chat data using localStorage
- Create a new conversation from the compose button
- Emoji picker and working dark mode toggle
- Create a new conversation and close the selected conversation
- Call, video and file-attachment icons are visual placeholders (not connected to a service)
- Responsive layout for desktop and mobile

## Project structure

```text
src/
  components/
    Avatar.jsx
    ChatWindow.jsx
    Sidebar.jsx
  data/
    initialChats.js
  App.jsx
  main.jsx
  styles.css
```

Note: This is a front-end chat simulation. Messages are stored in the browser's localStorage; real-time communication between different users/devices would require a backend and WebSocket service such as Socket.IO.


## Demo limitations

This task is implemented as a browser-only frontend. Messages are persisted on the same browser/device and are not sent to another user's device. Voice calls, video calls, file attachments, contacts management and settings are shown as disabled visual placeholders. A production live-chat system needs authentication, a backend API, a database and a real-time transport such as WebSockets/Socket.IO.

## GitHub Actions learning workspace

Push the project to a GitHub repository and enable GitHub Pages in **Settings -> Pages -> Build and deployment -> GitHub Actions**.

The workflows demonstrate the main GitHub Actions concepts:

- `ci.yml` — matrix builds for Node.js 18 and 20 on pushes and pull requests
- `reusable-build.yml` — a reusable workflow with typed inputs
- `call-reusable-build.yml` — how to call a reusable workflow and upload a pull-request artifact
- `manual-build.yml` — `workflow_dispatch` inputs and environment selection
- `scheduled-health.yml` — a Monday cron schedule plus manual execution
- `deploy-pages.yml` — build and deploy the Vite application to GitHub Pages

Try these exercises:

1. Open a pull request and inspect the matrix and reusable workflow runs.
2. Run **Manual build** from the Actions tab and choose an environment and Node.js version.
3. Change the scheduled cron expression and observe the next run time in GitHub.
4. Add a failing step to a feature branch and verify that the pull-request check fails.
5. Enable Pages and deploy `main` using **Deploy to GitHub Pages**.
