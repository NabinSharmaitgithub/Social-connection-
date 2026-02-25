# CrossSocial Finder MVP

CrossSocial Finder is a people-discovery engine that helps find a person's accounts across multiple social media platforms using name similarity, username heuristics, and bio matching.

## Project Structure

- `backend/`: FastAPI application containing the matching engine and mock data.
- `frontend/`: Next.js application providing the user interface.

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm or yarn

### Running the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`.

### Running the Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## Matching Engine

The Phase 1 MVP uses a weighted text-similarity scoring system:
- **Name Similarity (30%)**: Compares the searched name with the profile's display name.
- **Username Similarity (40%)**: Heuristically guesses potential usernames based on the name and matches them.
- **Bio Similarity (30%)**: Checks for keyword matches and name mentions in the profile bio.

Matches with a confidence score above **50%** are displayed to the user.
