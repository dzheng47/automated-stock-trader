// models/User.js
import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // In a real app, hash passwords!
  createdAt: { type: Date, default: Date.now },
  holdings: [
    {
      symbol: { type: String, required: true },
      qty:    { type: Number, required: true, default: 0 }
    }
  ]
});

export default model('User', userSchema);
