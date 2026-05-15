# Lead Generator

A local business lead generation tool that searches Google Places and exports structured lead data directly to Google Sheets, with a web UI for running searches and viewing results.

![Full UI](screenshots/FullUI.png)

---

## Features

- Search any business type and location via Google Places API (New)
- Paginated results displayed in a clean dark-themed UI
- Automatically writes results to a new Google Sheets tab per search
- Download results as CSV
- Handles pagination for requests beyond 20 results
- Timestamps in MYT (UTC+8)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python, FastAPI, uvicorn |
| Frontend | React, Vite |
| APIs | Google Places API (New), Google Sheets API |
| Auth | Google Service Account |
| Package manager | uv |

---

## Project Structure

```
Lead_Generation/
├── backend/
│   ├── api.py              # FastAPI app and routes
│   ├── config/
│   │   └── settings.py     # Loads .env variables
│   └── core/
│       ├── fetcher.py      # Google Places API calls + pagination
│       ├── parser.py       # Parses raw API response into lead rows
│       └── sheets.py       # Google Sheets writing and formatting
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── components/
│           ├── Sidebar.jsx       # Query input and search history
│           └── ResultsPanel.jsx  # Results table with pagination
├── main.py                 # CLI entry point
├── .env                    # API keys (not committed)
├── service_account.json    # Google credentials (not committed)
└── pyproject.toml
```

---

## Setup

### 1. Prerequisites

- Python 3.11+
- Node.js 18+
- [uv](https://docs.astral.sh/uv/) package manager
- A Google Cloud project with the following APIs enabled:
  - Places API (New)
  - Google Sheets API
  - Google Drive API

### 2. Clone the repo

```bash
git clone https://github.com/yourusername/lead-generation.git
cd lead-generation
```

### 3. Install Python dependencies

```bash
uv sync
```

### 4. Install frontend dependencies

```bash
cd frontend
npm install
```

### 5. Configure environment variables

Create a `.env` file in the project root:

```
GOOGLE_PLACES_API_KEY=your_places_api_key
GOOGLE_SERVICE_ACCOUNT=service_account.json
GOOGLE_SHEET_ID=your_google_sheet_id
```

### 6. Set up Google Service Account

1. Go to **Google Cloud Console → APIs & Services → Credentials**
2. Create a Service Account and download the JSON key
3. Save it as `service_account.json` in the project root
4. Share your Google Sheet with the service account email as **Editor**

---

## Running the App

### Start the backend

```bash
uv run uvicorn backend.api:app --reload
```

### Start the frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

![Landing Page](screenshots/LandingPage.png)

---

## Usage

1. Enter a search query in the sidebar, e.g. `Robotics Center in Kuala Lumpur`
2. Set the number of leads to fetch (1–100)
3. Click **Search**

4. Results appear in the table on the right

![Results Table](screenshots/LeadResultsTable.png)

5. A new tab is automatically created in your Google Sheet

![Google Sheets Output](screenshots/LeadResultsInGoogleSheet.png)

6. Use the **← Prev / Next →** buttons to page through results
7. Click **↓ Download CSV** to export the current session

---

## CLI Usage

The tool can also be run directly from the terminal without the UI:

```bash
uv run main.py "robotics center Kuala Lumpur" 20
```

---

## Google Sheets Output Format

Each search creates a new tab named by timestamp (MYT). The tab contains:

| Row | Content |
|---|---|
| 1 | Query label + search query |
| 2 | Captured at label + timestamp |
| 3 | Column headers (highlighted in pastel blue) |
| 4+ | Lead rows |

---

## Lead Fields

| Field | Description |
|---|---|
| NAME | Business name |
| TYPE | Primary business type |
| STATUS | OPERATIONAL / CLOSED |
| PHONE | Local phone number |
| WEBSITE | Business website URL |
| ADDRESS | Full formatted address |
| RATING | Google rating (1–5) |
| REVIEWS | Total number of reviews |
| HOURS | Operating hours (Mon–Sun) |

---

## Cost

Uses the **Google Places API (New) Text Search** endpoint.

- **Price:** $0.032 per request
- **Free credit:** $300 on Google Cloud trial
- Each run = 1 request per 20 results (e.g. fetching 45 leads = 3 requests = $0.096)

Monitor usage at **Google Cloud Console → APIs & Services → Places API (New) → Quotas**.
