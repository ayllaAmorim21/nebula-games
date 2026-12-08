import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import prisma from '../database/prisma.js';

const JWT_SECRET = process.env.JWT_SECRET || 'chave_secreta_nebula_games_2026';

const registerSchema = z.object({
  name: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres.').optional(),
  nome: z.string().min(2, 'O nome deve ter pelo menos 2 caracteres.').optional(),
  email: z.string().email('E-mail inválido.'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.').optional(),
  senha: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.').optional(),
  pais: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('E-mail inválido.'),
  password: z.string().min(1, 'A senha é obrigatória.').optional(),
  senha: z.string().min(1, 'A senha é obrigatória.').optional(),
});

export const register = async (req, res) => {
  try {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0].message,
      });
    }

    const { name, nome, email, password, senha, pais } = parsed.data;
    const nomeFinal = (nome || name || '').trim();
    const senhaFinal = senha || password;

    if (!nomeFinal || !senhaFinal) {
      return res.status(400).json({
        ok: false,
        error: 'Nome e senha são obrigatórios.',
      });
    }

    const emailNormalizado = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: emailNormalizado },
    });

    if (existingUser) {
      return res.status(409).json({
        ok: false,
        error: 'Este e-mail já está cadastrado.',
      });
    }

    const hashedPassword = await bcrypt.hash(senhaFinal, 10);

    const user = await prisma.user.create({
      data: {
        nome: nomeFinal,
        email: emailNormalizado,
        senha: hashedPassword,
        pais: pais || 'Brasil',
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

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const usuarioCompat = { ...user, name: user.nome };

    return res.status(201).json({
      ok: true,
      message: 'Usuário cadastrado com sucesso!',
      token,
      user: usuarioCompat,
      usuario: usuarioCompat,
    });
  } catch (error) {
    console.error('Erro no cadastro:', error);
    return res.status(500).json({ ok: false, error: 'Erro interno no servidor.' });
  }
};

export const login = async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0].message,
      });
    }

    const { email, password, senha } = parsed.data;
    const senhaFinal = senha || password;

    if (!senhaFinal) {
      return res.status(400).json({
        ok: false,
        error: 'A senha é obrigatória.',
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return res.status(401).json({
        ok: false,
        error: 'E-mail ou senha incorretos.',
      });
    }

    const isPasswordValid = await bcrypt.compare(senhaFinal, user.senha);
    if (!isPasswordValid) {
      return res.status(401).json({
        ok: false,
        error: 'E-mail ou senha incorretos.',
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { senha: _, ...semSenha } = user;
    const usuarioCompat = { ...semSenha, name: user.nome };

    return res.json({
      ok: true,
      message: `Bem-vindo(a), ${user.nome}!`,
      token,
      user: usuarioCompat,
      usuario: usuarioCompat,
    });
  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ ok: false, error: 'Erro interno no servidor.' });
  }
};