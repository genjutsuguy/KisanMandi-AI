# KisanMandi AI

A simple web app to help farmers skip long mandi gate queues, check which nearby mandi actually pays the most *after* transport and fees, and figure out whether to sell today or wait in cold storage.

Live: [kisan-mandi-ai.vercel.app](https://kisan-mandi-ai.vercel.app)  
Repo: [github.com/Ashmitaman/KisanMandi-AI](https://github.com/Ashmitaman/KisanMandi-AI)

## What it does

- **Mandi Slot Booking (Gate Pass):** Pick a less-crowded arrival slot and get an instant `KM-XXXXXX` gate pass with a gate lane and wait-time estimate. Bookings use atomic SQLite transactions so slots don't overbook, and cancelling a pass frees the slot back up.
- **Net Take-Home Comparison:** Most farmers only look at the quoted rate. This subtracts freight, mandi fees, commission, and unloading charges to show what you actually take home at each mandi.
- **Sell Today vs. Hold:** Checks if keeping crops in cold storage or a godown is worth it after rent, weight loss (shrinkage), and shelf-life limits. Also flags WDRA/e-NWR eligible storages.
- **Bilingual + MandiMitra AI:** Switch between English and Hindi anytime. There's also a built-in helper drawer (EN/Hindi/Hinglish with voice support), short EN/HI demo videos, and Clerk login.

## Built with

- Frontend: plain HTML, CSS, JavaScript, Chart.js, Clerk
- Backend: Python (FastAPI), Pydantic, SQLite
- Hosting: Vercel

## Demo data (Patna region)

Everything runs on seeded demo data right now:

- **Crops:** Wheat, Potato, Onion, Tomato, Maize
- **Mandis:** Mushallahpur Bazar Samiti (4 km), Patna City Market Yard (12 km), Hajipur Mandi (21 km), Bihta Mandi (30 km)
- **Storages:** Shalimar Cold Storage Anisabad (4 km, WDRA), Danapur Agri Godown (11 km, WDRA), Vaishali Cold Chain Hub (20 km)

## Folder layout

```text
kisan-mandi-ai/
├── backend/
│   ├── calculators.py
│   ├── database.py
│   ├── main.py
│   ├── requirements.txt
│   └── schemas.py
├── frontend/
│   ├── assets/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── pyproject.toml
├── requirements.txt
└── README.md
