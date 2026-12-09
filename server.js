require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectToDB = require('./config/db.js');
const { standardLimiter } = require('./middleware/rateLimiters');
const categoriesRoutes = require('./routes/categories.routes');

const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));
app.use('/api', standardLimiter);
app.use('/api/categories', categoriesRoutes);


app.use('/api/auth', authRoutes);

async function startServer() {
  const PORT = process.env.PORT || 3000;
  await connectToDB();
  app.listen(PORT, () => console.log(`App is running on port ${PORT}`));
}

startServer();