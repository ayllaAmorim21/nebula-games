import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/authRoutes.js';
import gameRoutes from './routes/gameRoutes.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, '../public')));

// Middleware para validar o Token JWT
function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ ok: false, error: 'Sessão não iniciada.' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'chave_secreta_nebula_games_2026', (err, payload) => {
    if (err) {
      return res.status(403).json({ ok: false, error: 'Token inválido ou expirado.' });
    }
    req.userId = Number(payload.id || payload.userId);
    next();
  });
}

// Rotas da API existentes
app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);

// =====================================================================
// ETAPA 1: BIBLIOTECA DO JOGADOR NO MYSQL
// =====================================================================

app.get('/api/library', autenticarToken, async (req, res) => {
  try {
    const itens = await prisma.libraryItem.findMany({
      where: { userId: req.userId },
      include: { game: true },
      orderBy: { acquiredAt: 'desc' },
    });

    const biblioteca = itens.map((item) => ({
      id: item.game.id,
      titulo: item.game.title,
      categoria: item.game.genre,
      preco: item.game.price,
      descricao: item.game.description,
      imagem: item.game.coverImage,
    }));

    return res.json({ ok: true, biblioteca });
  } catch (erro) {
    console.error('Erro ao carregar biblioteca:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao carregar biblioteca.' });
  }
});

app.post('/api/library', autenticarToken, async (req, res) => {
  try {
    const { titulo, categoria, preco, descricao, imagem } = req.body;
    if (!titulo) {
      return res.status(400).json({ ok: false, error: 'Título do jogo obrigatório.' });
    }

    const jogoBanco = await prisma.game.upsert({
      where: { title: titulo },
      update: {},
      create: {
        title: titulo,
        genre: categoria || 'Aventura',
        price: Number(preco) || 0,
        description: descricao || '',
        coverImage: imagem || 'images/Logo_Neon.png',
      },
    });

    await prisma.libraryItem.upsert({
      where: {
        userId_gameId: {
          userId: req.userId,
          gameId: jogoBanco.id,
        },
      },
      update: {},
      create: {
        userId: req.userId,
        gameId: jogoBanco.id,
      },
    });

    return res.json({ ok: true, message: 'Jogo adicionado à biblioteca!' });
  } catch (erro) {
    console.error('Erro ao salvar na biblioteca:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao adquirir jogo.' });
  }
});

// =====================================================================
// ETAPA 2: PERFIL DO JOGADOR NO MYSQL
// =====================================================================

app.get('/api/profile', autenticarToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        nome: true,
        email: true,
        pais: true,
        avatar: true,
        bio: true,
        titulo: true,
        generoFavorito: true,
        discord: true,
      },
    });

    if (!user) return res.status(404).json({ ok: false, error: 'Usuário não encontrado.' });
    return res.json({ ok: true, usuario: user });
  } catch (erro) {
    console.error('Erro ao buscar perfil:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao buscar perfil.' });
  }
});

app.put('/api/profile', autenticarToken, async (req, res) => {
  try {
    const { nome, titulo, generoFavorito, discord, bio, avatar } = req.body;

    const atualizado = await prisma.user.update({
      where: { id: req.userId },
      data: {
        nome: nome?.trim() || undefined,
        titulo: titulo || 'Explorador Iniciante',
        generoFavorito: generoFavorito || 'RPG',
        discord: discord?.trim() || null,
        bio: bio?.trim() || null,
        avatar: avatar || null,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        pais: true,
        avatar: true,
        bio: true,
        titulo: true,
        generoFavorito: true,
        discord: true,
      },
    });

    return res.json({ ok: true, usuario: atualizado });
  } catch (erro) {
    console.error('Erro ao atualizar perfil:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao salvar perfil no MySQL.' });
  }
});

// =====================================================================
// ETAPA 3: BUSCAR JOGADORES E SISTEMA DE AMIGOS NO MYSQL
// =====================================================================

app.get('/api/users/search', autenticarToken, async (req, res) => {
  try {
    const q = (req.query.q || '').trim();

    const usuarios = await prisma.user.findMany({
      where: {
        id: { not: req.userId },
        ...(q
          ? {
              OR: [
                { nome: { contains: q } },
                { discord: { contains: q } },
              ],
            }
          : {}),
      },
      select: {
        id: true,
        nome: true,
        titulo: true,
        discord: true,
        avatar: true,
      },
      take: 15,
    });

    return res.json({ ok: true, jogadores: usuarios });
  } catch (erro) {
    console.error('Erro ao buscar jogadores:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao buscar jogadores.' });
  }
});

app.get('/api/friends', autenticarToken, async (req, res) => {
  try {
    const relacoes = await prisma.friendship.findMany({
      where: {
        OR: [{ solicitanteId: req.userId }, { destinatarioId: req.userId }],
      },
      include: {
        solicitante: { select: { id: true, nome: true, titulo: true, avatar: true, discord: true } },
        destinatario: { select: { id: true, nome: true, titulo: true, avatar: true, discord: true } },
      },
    });

    const listaFormatada = relacoes.map((rel) => {
      const souSolicitante = rel.solicitanteId === req.userId;
      const outroUsuario = souSolicitante ? rel.destinatario : rel.solicitante;
      return {
        friendshipId: rel.id,
        userId: outroUsuario.id,
        nome: outroUsuario.nome,
        titulo: outroUsuario.titulo || 'Explorador Iniciante',
        avatar: outroUsuario.avatar || 'images/Logo_Neon.png',
        discord: outroUsuario.discord || '',
        status: rel.status,
        direcao: souSolicitante ? 'enviado' : 'recebido',
      };
    });

    return res.json({ ok: true, amigos: listaFormatada });
  } catch (erro) {
    console.error('Erro ao listar amigos:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao carregar amigos.' });
  }
});

app.post('/api/friends/request', autenticarToken, async (req, res) => {
  try {
    const destinatarioId = Number(req.body.destinatarioId);
    if (!destinatarioId || destinatarioId === req.userId) {
      return res.status(400).json({ ok: false, error: 'Jogador inválido.' });
    }

    const existente = await prisma.friendship.findFirst({
      where: {
        OR: [
          { solicitanteId: req.userId, destinatarioId },
          { solicitanteId: destinatarioId, destinatarioId: req.userId },
        ],
      },
    });

    if (existente) {
      return res.status(400).json({ ok: false, error: 'Já existe um pedido ou amizade com este jogador.' });
    }

    await prisma.friendship.create({
      data: {
        solicitanteId: req.userId,
        destinatarioId,
        status: 'pendente',
      },
    });

    return res.json({ ok: true, message: 'Pedido de amizade enviado!' });
  } catch (erro) {
    console.error('Erro ao pedir amizade:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao enviar pedido.' });
  }
});

app.put('/api/friends/:id/accept', autenticarToken, async (req, res) => {
  try {
    const friendshipId = Number(req.params.id);
    await prisma.friendship.updateMany({
      where: {
        id: friendshipId,
        destinatarioId: req.userId,
      },
      data: { status: 'aceito' },
    });

    return res.json({ ok: true, message: 'Pedido de amizade aceito!' });
  } catch (erro) {
    console.error('Erro ao aceitar amizade:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao aceitar pedido.' });
  }
});

app.delete('/api/friends/:id', autenticarToken, async (req, res) => {
  try {
    const friendshipId = Number(req.params.id);
    await prisma.friendship.deleteMany({
      where: {
        id: friendshipId,
        OR: [{ solicitanteId: req.userId }, { destinatarioId: req.userId }],
      },
    });

    return res.json({ ok: true, message: 'Relação removida.' });
  } catch (erro) {
    console.error('Erro ao remover amizade:', erro);
    return res.status(500).json({ ok: false, error: 'Erro ao remover amigo.' });
  }
});

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// Rota de saúde da API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor Nebula Games online!' });
});

// Rota de API para receber e salvar mensagens da aba Contato no MySQL
app.post('/api/contato', async (req, res) => {
  try {
    const { nome, email, mensagem } = req.body;

    if (!nome?.trim() || !email?.trim() || !mensagem?.trim()) {
      return res.status(400).json({
        ok: false,
        error: 'Preencha nome, e-mail e mensagem antes de enviar.',
      });
    }

    await prisma.contactMessage.create({
      data: {
        nome: nome.trim(),
        email: email.trim(),
        mensagem: mensagem.trim(),
      },
    });

    return res.json({
      ok: true,
      message: `Obrigada, ${nome.trim()}! Sua mensagem foi salva no banco de dados.`,
    });
  } catch (erro) {
    console.error('Erro ao salvar mensagem de contato:', erro);
    return res.status(500).json({
      ok: false,
      error: 'Erro interno ao enviar mensagem.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});