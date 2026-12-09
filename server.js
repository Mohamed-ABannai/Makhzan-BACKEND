require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectToDB = require('./config/db.js');
const { standardLimiter } = require('./middleware/rateLimiters');
const categoriesRoutes = require('./routes/categories.routes');
const verifyToken = require('./middleware/verifyToken.js')

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/users.routes')
const supplierRoutes=require('./routes/suppliers.routes.js')
const customerRoutes=require('./routes/customers.routes.js')
const inventoryRoutes = require('./routes/inventory.routes');
const invoicesRoutes = require('./routes/invoices.routes');

const app = express();


app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));
app.use('/api', standardLimiter);
app.use('/api/categories', categoriesRoutes);
app.use('/api/inventory', inventoryRoutes);


app.use('/api/auth', authRoutes);
app.use('/api/users',verifyToken, userRoutes)
app.use('/api/suppliers',verifyToken,supplierRoutes)
app.use('/api/customers',verifyToken,customerRoutes)
app.use('/api/invoices',verifyToken,invoicesRoutes)


async function startServer() {
  const PORT = process.env.PORT || 3000;
  await connectToDB();
  app.listen(PORT, () => console.log(`App is running on port ${PORT}`));
}

startServer();