# HealthSync Coach (Design Prototype)

This repository outlines the cross-platform **HealthSync Coach** experience across Android (Expo React Native) and web, backed by an Express + MongoDB API. The original calculator files remain for reference; new folders provide the app skeleton.

## Structure
- `server/` – Express API with MongoDB schemas and routes for auth, users, health metrics, and workouts. Socket.IO scaffolding is present for optional real-time pushes when the Android app syncs new data.
- `mobile/` – Expo React Native app with screens for login, dashboard, workouts, and profile/tag management. Google Fit / Health Connect ingestion is expected on Android; web relies on backend sync data.
- `web/` – React web dashboard using the same API. It refreshes data from the backend because browsers cannot read wearable sensors directly.

## Key Behaviors & Notes
- **Health data ingestion** starts on Android via Google Fit / Health Connect and is pushed to the backend (`POST /api/health/metrics/bulk`). Background sync frequency depends on OS power policy; a manual refresh is available in the dashboard.
- **Medical tags** power personalized workout recommendations (`GET /api/workouts/recommended`).
- **Workouts + streaks** are tracked server-side with `WorkoutCompletion` documents and an on-the-fly streak calculator.
- **YouTube tutorials** should be embedded in-app via WebView/iframe; the server stores video metadata and can be extended with the YouTube Data API.

> Future improvements: add Apple Health / Fitbit connectors, granular background jobs, and Socket.IO events that broadcast updates to active web sessions when phone syncs complete.
