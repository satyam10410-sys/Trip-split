# TripSplit

Collaborative group trip planner with multi-stop routes, mid-trip join/leave tracking, deterministic expense splitting, live balances, and debt-minimized settlement.

## Features
- **Trip & Group Management:** Create trips with name, origin, destination, dates, and currency; invite via code; join mid-trip or mark members as left early; Admin and Member roles.
- **Multi-Stop Route Planner:** Add, reorder, and remove intermediate stops, set travel modes (`car`, `bus`, `train`, `flight`, `bike`, `walking`), and record arrival/departure times, stay duration, and notes.
- **Expense Tracking & Edge Cases:** Supports equal and exact splits, fixed/inherent costs, late-joiner/early-leaver filtering with Admin override, and integer-paise remainder distribution so shares sum to the exact total.
- **Live Balances & Final Settlement:** Tracks running net balances (`Paid - Consumed`), category and day-wise breakdowns, and greedy debt simplification.
- **Extra Features:** Email and password login/sign-up (with local fallback), live notification center, and one-click settlement plan copy.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express API (`server/`) with deterministic settlement logic (`server/logic.js`)

## Environment Variables
Copy `.env.example` to `.env` if configuring a backend URL:
- `VITE_API_URL` — Base URL for the backend API (defaults to `http://localhost:4000`)

## Setup & Run Locally
1. Frontend:
   ```bash
   npm install
   npm run dev