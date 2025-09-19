# Training Needs Assessment Tool

Express + MongoDB app to collect submissions for the Training Needs Assessment form.

## Setup

1. Install Node.js (v18+ recommended) and MongoDB Community Server.
2. Copy environment variables and configure MongoDB connection:

```
copy .env.example .env
```

If the above fails on Windows, create `.env` in the project root with:

```
MONGODB_URI=mongodb://127.0.0.1:27017/training_needs_assessment
PORT=3000
```

3. Install dependencies:

```
npm install
```

4. Run the server:

```
npm run dev
```

Open http://localhost:3000 to view the form.

## API

- POST `/api/submissions` accepts the JSON payload produced by the form and stores it in MongoDB.


