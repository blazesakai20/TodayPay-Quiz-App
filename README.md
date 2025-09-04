# Clone the repo
git clone https://github.com/yourusername/quiz-app-new-ui.git

# Navigate to project folder
cd quiz-app-new-ui

# Install dependencies
npm install

# Run locally
npm run dev

Open http://localhost:5173

Notes:
- The app will try to fetch OpenTDB via `/api/...` (configure vite proxy in vite.config.js). If API fails, it falls back to `src/data/questions.json`.
