// server.js

// 1. Import Express
const express = require('express');

// 2. Create an instance of the Express app
const app = express();

// 3. Define a port (you can choose any free port)
const PORT = 8038;

// 4. Add a simple route
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// 5. Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
