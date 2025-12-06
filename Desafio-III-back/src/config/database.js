const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    console.log('🔗 Conectando ao MongoDB Atlas...');

    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('✅ MongoDB Atlas conectado com sucesso!');

    
    return conn;
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB Atlas:', error.message);
    
  }
};


mongoose.connection.on('connected', () => {
  console.log('📡 Mongoose conectado ao MongoDB Atlas');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Erro na conexão Mongoose:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  Mongoose desconectado do MongoDB Atlas');
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('👋 Conexão com MongoDB Atlas fechada');
  process.exit(0);
});

module.exports = connectDB;