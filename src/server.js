import { connectDB } from './utils/db.js';
import app from './index.js';

const port = process.env.PORT || 8001;

// Connect to database and start server
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch(() => {
    // Start server even if DB fails
    app.listen(port, () => {
      console.log(`Server running on port ${port} (demo mode)`);
    });
  });
