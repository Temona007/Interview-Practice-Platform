# Interview Practice Platform

A minimal MVP web app for practicing technical interviews with AI simulation, coding challenges, and performance tracking.

## Features

- **AI Interview Simulation** – Behavioral and system design questions with simulated AI feedback and scoring
- **Coding Environment** – Automated test evaluation, hints, and real-time scoring
- **Recording & Playback** – Record your interview responses and play them back (uses browser MediaRecorder API)
- **Dashboard** – Analytics and performance tracking
- **Admin Panel** – View platform metrics and manage questions

## Tech Stack

- HTML5 / CSS3 / JavaScript (vanilla)
- Demo data (no backend)

## Getting Started

1. Open `index.html` in a browser, or serve the folder via a local server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node (npx)
npx serve .
```

2. Navigate to `http://localhost:8000`

## Project Structure

```
Interview-Practice-Platform/
├── index.html          # Landing page
├── interview.html      # AI interview simulation
├── coding.html         # Coding environment
├── dashboard.html      # User dashboard
├── admin.html          # Admin panel
├── css/
│   └── styles.css     # Shared styles
├── js/
│   ├── data.js        # Demo data
│   ├── app.js         # Shared utilities
│   ├── interview.js   # Interview logic + recording
│   ├── coding.js      # Coding environment logic
│   ├── dashboard.js   # Dashboard logic
│   └── admin.js      # Admin logic
└── README.md
```

## Browser Support

- Chrome, Firefox, Safari, Edge (latest)
- Recording requires HTTPS or localhost (for getUserMedia)
