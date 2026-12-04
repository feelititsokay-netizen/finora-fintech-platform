# Finora – Fintech Learning Platform

## About the Project
Finora is a fintech learning platform designed to help students and beginners understand finance and financial markets.

## Features
- Home dashboard
- Finance learning resources
- Market overview with sample educational data
- Financial calculator
- About section
- Backend API using Node.js and Express

## Technologies Used
- HTML, CSS and JavaScript
- Node.js
- Express.js
- REST API

## Project Structure
```text
finora-fintech-platform/
├── www/
│   └── index.html
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
└── README.md
```

## How to Run the Backend
1. Open the backend folder in the terminal.
2. Run `npm install`.
3. Run `npm start`.
4. Visit `http://localhost:5000`.

## API Endpoints
- `/` – API welcome message
- `/api/health` – Backend health status
- `/api/learning` – Learning resources
- `/api/market` – Sample market data
- `/api/calculator` – Financial calculator

## Deployment
Frontend: Cloudflare Workers  
Backend: Local development (deployment planned)

## Disclaimer
Market figures are sample educational data and are not live financial market prices.
