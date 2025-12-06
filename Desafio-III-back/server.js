const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./src/config/database');

const itemRoutes = require('./src/routes/itemRoutes');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();


app.use('/api/items', itemRoutes);


app.get('/', (req, res) => {
  res.json({ 
    message: 'API CRUD funcionando!',
    version: '1.0.0',
    endpoints: {
      items: '/api/items'
    }
  });
});


app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🔗 http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api/items`);
});