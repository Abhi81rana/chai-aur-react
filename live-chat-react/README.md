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
