# 🚀 Nebula Games — Plataforma Digital de Jogos

Plataforma web full-stack inspirada na Steam, desenvolvida por **Aylla Amorim** como Projeto Integrador. O sistema combina uma cena interativa de introdução com parallax e partículas a uma loja completa de jogos com autenticação, biblioteca persistente, perfil personalizável, sistema de amigos e formulário de contato integrado ao MySQL.

---

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3, JavaScript (Vanilla ES6+, Canvas API, FileReader)
- **Back-end:** Node.js, Express.js
- **Banco de Dados & ORM:** MySQL, Prisma ORM
- **Autenticação & Segurança:** JSON Web Token (JWT), bcryptjs, Zod

---

## ✨ Funcionalidades

- **Cena de Introdução Interativa:** Efeito parallax no cenário, mascotinha com movimento de cabeça acompanhando o cursor e partículas bioluminescentes em `<canvas>`.
- **Catálogo & Vitrine Estilo Steam:** Carrossel de destaques, mega-menus dropdown, busca em tempo real e filtros por gênero ou preço (gratuitos e pagos).
- **Autenticação de Usuários:** Cadastro e login com criptografia de senha e sessão via JWT.
- **Biblioteca Pessoal:** Aquisição/resgate de jogos persistida no MySQL por usuário.
- **Perfil do Jogador & Comunidade:** Upload de avatar, escolha de título e gênero favorito, cálculo dinâmico de nível/XP, insígnias desbloqueáveis, busca de jogadores e sistema de pedidos de amizade.
- **Fale Conosco:** Formulário de contato na aba *Sobre* com armazenamento direto no banco de dados (`ContactMessage`).

---

## 📁 Estrutura do Projeto

```text
meu-portfolio-rpg/
├── prisma/
│   ├── migrations/         # Histórico de migrações do banco
│   ├── schema.prisma       # Modelos do banco (User, Game, LibraryItem, Friendship, ContactMessage)
│   └── seed.js             # Script de população inicial de dados
├── public/
│   ├── images/             # Capas, cenários e ícones
│   ├── autentico.js        # Lógica de autenticação no front-end (login/cadastro)
│   ├── cadastro.html       # Tela de cadastro
│   ├── index.html          # Página principal (Floresta + Loja Steam)
│   ├── login.html          # Tela de login
│   ├── script.js           # Lógica principal da vitrine, perfil, amigos e contato
│   └── style.css           # Estilização global
├── src/
│   ├── controllers/        # Controladores (authController.js, gameController.js)
│   ├── database/           # Conexão e instância do Prisma Client (prisma.js)
│   ├── routes/             # Rotas modulares (authRoutes.js, gameRoutes.js)
│   └── server.js           # Servidor Express e endpoints da API
├── .env                    # Variáveis de ambiente (DATABASE_URL, JWT_SECRET, PORT)
├── .gitignore              # Arquivos e pastas ignorados pelo Git
├── package.json            # Dependências e scripts do projeto
├── package-lock.json       # Trava de versões das dependências
├── prisma.config.ts        # Configuração do Prisma ORM
└── README.md               # Documentação do projeto

---

## ⚙️ Como Executar Localmente

1.Clone o repositório e acesse a pasta do projeto:
git clone <url-do-seu-repositorio>
cd meu-portfolio-rpg

2.Instale as dependências:
npm install

3.Configure as variáveis de ambiente:
Crie um arquivo .env na raiz do projeto com base nas suas credenciais do MySQL:
DATABASE_URL="mysql://usuario:senha@localhost:3306/nebula_games"
JWT_SECRET="sua_chave_secreta_aqui"
PORT=3000

4.Sincronize o banco de dados e gere o Prisma Client:
npx prisma db push
npx prisma generate

5.Inicie o servidor:
npm run dev

6.Acesse no navegador:
Abra http://localhost:3000 (não utilize o Live Server, pois o back-end Node/Express serve os arquivos estáticos e a API na porta 3000).

## 🔌 Principais Endpoints da API

```text
/api
├── /auth
│   ├── POST   /register          # Cadastra um novo usuário
│   └── POST   /login             # Autentica o usuário e retorna o token JWT
├── /games
│   └── GET    /                  # Lista os jogos cadastrados no banco
├── /library
│   ├── GET    /                  # Lista os jogos da biblioteca do usuário autenticado
│   └── POST   /                  # Adiciona um jogo à biblioteca do usuário
├── /profile
│   ├── GET    /                  # Consulta os dados do perfil do jogador
│   └── PUT    /                  # Atualiza os dados do perfil do jogador
├── /users
│   └── GET    /search            # Busca outros jogadores na plataforma
├── /friends
│   ├── GET    /                  # Lista amigos e pedidos pendentes
│   ├── POST   /request           # Envia um pedido de amizade
│   ├── PUT    /:id/accept        # Aceita um pedido de amizade
│   └── DELETE /:id               # Remove uma amizade ou cancela pedido
└── /contato
    └── POST   /                  # Salva mensagens enviadas pelo formulário de contato

👩‍💻 Autora
Desenvolvido por Aylla Amorim.