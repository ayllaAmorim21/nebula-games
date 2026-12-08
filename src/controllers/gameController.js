import { z } from 'zod';
import prisma from '../database/prisma.js';

const gameSchema = z.object({
  title: z.string().min(2, 'O título do jogo é obrigatório.'),
  genre: z.string().min(2, 'O gênero é obrigatório.'),
  description: z.string().min(5, 'A descrição deve ter pelo menos 5 caracteres.'),
  coverImage: z.string().min(1, 'A imagem de capa é obrigatória.'),
  rating: z.number().min(0).max(10).optional().default(0),
});

export const getAllGames = async (req, res) => {
  try {
    const games = await prisma.game.findMany({
      orderBy: { id: 'asc' },
    });
    return res.json({ ok: true, games });
  } catch (error) {
    console.error('Erro ao listar jogos:', error);
    return res.status(500).json({ ok: false, error: 'Erro ao buscar jogos.' });
  }
};

export const getGameById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const game = await prisma.game.findUnique({ where: { id } });

    if (!game) {
      return res.status(404).json({ ok: false, error: 'Jogo não encontrado.' });
    }

    return res.json({ ok: true, game });
  } catch (error) {
    console.error('Erro ao buscar jogo:', error);
    return res.status(500).json({ ok: false, error: 'Erro ao buscar jogo.' });
  }
};

export const createGame = async (req, res) => {
  try {
    const parsed = gameSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0].message,
      });
    }

    const game = await prisma.game.create({
      data: parsed.data,
    });

    return res.status(201).json({
      ok: true,
      message: 'Jogo cadastrado com sucesso!',
      game,
    });
  } catch (error) {
    console.error('Erro ao cadastrar jogo:', error);
    return res.status(500).json({ ok: false, error: 'Erro ao cadastrar jogo.' });
  }
};

export const deleteGame = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.game.delete({ where: { id } });
    return res.json({ ok: true, message: 'Jogo removido com sucesso!' });
  } catch (error) {
    console.error('Erro ao remover jogo:', error);
    return res.status(500).json({ ok: false, error: 'Erro ao remover jogo.' });
  }
};