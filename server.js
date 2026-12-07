const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota de API para receber mensagens da aba Contato
app.post('/api/contato', (req, res) => {
  const { nome, email, mensagem } = req.body;
  console.log('Nova mensagem no portfólio:', { nome, email, mensagem });
  res.json({ ok: true, message: `Obrigada, ${nome}! Sua mensagem foi recebida.` });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});