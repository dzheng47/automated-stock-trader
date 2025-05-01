// server.js
import app from './app.js';

const PORT = process.env.PORT || 8038;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default server; // export for testing