// server/seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log('Connected to MongoDB Atlas');

  const newUser = new User({
    username: 'vscodeuser',
    email: 'vscode@example.com',
    password: 'test123',
    createdAt: new Date()
  });

  await newUser.save();
  console.log('✅ User inserted successfully!');

  mongoose.disconnect();
})
.catch(err => {
  console.error('❌ Error connecting to MongoDB Atlas:', err);
});
