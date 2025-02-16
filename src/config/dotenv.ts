import dotenv from 'dotenv';

dotenv.config();

export const config = {
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/polls_db',
  PORT: process.env.PORT || 3000
};
