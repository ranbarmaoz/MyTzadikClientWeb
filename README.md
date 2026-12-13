<div align="center">
  <img src="public/MyTzadikLogo.jpg" alt="MyTzadik" width="140">

  # MyTzadik — Web Client

  **A location-based React web app for finding, planning and visiting sites, with a built-in Tehilim reader and AI assistant.**

  ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
  ![Google Maps](https://img.shields.io/badge/Google%20Maps-API-4285F4?logo=googlemaps&logoColor=white)
  ![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-Nominatim-7EBC6F?logo=openstreetmap&logoColor=white)

  [Project page](https://ranbarmaoz.github.io/projects/mytzadik.html) · [Author: Ran Bar Maoz](https://ranbarmaoz.github.io/)
</div>

## Overview

MyTzadik helps users find sites near them, plan a visit and access related content in one place. It is the web client of a team project; this repository contains the React front end, which talks to a separate REST back end.

## Features

- **Interactive map** — browse sites on Google Maps.
- **Closest site** — find the nearest location to the user's current position.
- **Search** — look up sites by name and place, with OpenStreetMap (Nominatim) geocoding.
- **Route planning** — build a multi-stop route and open it in Google Maps.
- **Tehilim reader** — read by chapter or by the letters of a name.
- **AI chat assistant** — conversational help inside the app.
- **Accounts and history** — registration, JWT-based login and a personal visit history.
- **Contact flow** — messages are sent directly by email (EmailJS), redesigned after a user focus group showed that the old `mailto:` flow lost messages.

## Tech stack

| Area | Technologies |
| --- | --- |
| UI | React 19, React Router 7, React Icons, CSS |
| State | Preact Signals for React |
| Maps and location | `@react-google-maps/api`, OpenStreetMap Nominatim |
| Auth | JWT (`jwt-decode`) with protected routes |
| Integrations | REST back end, EmailJS, OpenAI chat completions |
| Testing | React Testing Library, Jest |

## Project structure

```
src/
  Pages/        Screens: map, search, closest site, route planner, Tehilim, auth, contact
  Components/   Reusable UI: map, cards, inputs, AI chat dialog
  Layout/       App and login layouts, header
  Routes/       Routing and protected routes
  Utils/        API client, helpers, Tehilim data
  Hooks/        Settings and theme signals
  Config/       Texts (Hebrew / English) and menu
```

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your own values
npm start
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `REACT_APP_API_BASE_URL` | Base URL of the back-end REST API |
| `REACT_APP_GOOGLE_MAPS_API_KEY` | Google Maps JavaScript API key (restrict it to your domains in Google Cloud) |
| `REACT_APP_OPENAI_API_KEY` | Key for the AI chat assistant (development only — see note below) |

> **Security note:** variables prefixed with `REACT_APP_` are bundled into the browser build and are visible to anyone. In production, AI requests should go through the back end rather than calling OpenAI directly from the client.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the development server |
| `npm test` | Run tests in watch mode |
| `npm run build` | Create a production build in `build/` |

## Credits

Developed as a team project. Web client by **Ran Bar Maoz** ([GitHub](https://github.com/ranbarmaoz) · [LinkedIn](https://www.linkedin.com/in/ran-bar-maoz/)) together with the project team.
