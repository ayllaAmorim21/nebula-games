import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const games = [
  {
    title: 'Crônicas do Reino Esquecido',
    genre: 'RPG',
    description: 'RPG de turno com mundo aberto e escolhas que mudam a história.',
    coverImage: 'images/cronicas-do-reino-esquecido_capa.jpg',
    rating: 9.5,
  },
  {
    title: 'Sombras de Aethelgard',
    genre: 'Ação',
    description: 'Combate frenético em masmorras sombrias com chefes desafiadores.',
    coverImage: 'images/sombras-de-aethrlgard-capa.jpg',
    rating: 9.0,
  },
  {
    title: 'Além do Silêncio',
    genre: 'Indie',
    description: 'Resolva enigmas em uma aventura emocional por um mundo misteriosamente vazio.',
    coverImage: 'images/alem-do-silencio-capa.jpg',
    rating: 8.8,
  },
  {
    title: 'Império das Sombras',
    genre: 'Estratégia',
    description: 'Lidere um império secreto e domine nações usando inteligência e espionagem',
    coverImage: 'images/imperio-das-sombras-capa.jpg',
    rating: 9.1,
  },
  {
    title: 'Tomoyo: Destino Eterno',
    genre: 'Anime',
    description: 'Acompanhe uma jovem guerreira que precisa proteger seu mundo de uma antiga maldição.',
    coverImage: 'images/tomoyo-destinoEterno-capa.jpg',
    rating: 8.7,
  },
  {
    title: 'Ecos de Sakura',
    genre: 'JRPG',
    description: 'Viaje por um reino inspirado no Japão feudal em busca de espíritos lendários.',
    coverImage: 'images/01_capa_ecos_de_sakura.png',
    rating: 9.4,
  },
  {
    title: 'Lâmina do Oblívio',
    genre: 'Hack and Slash',
    description: 'Enfrente hordas de yokais utilizando uma espada com poderes proibidos.',
    coverImage: 'images/01_capa_lamina_do_oblivio.png',
    rating: 8.9,
  },
  {
    title: 'Além do Horizonte',
    genre: 'Mundo aberto',
    description: 'Explore um vasto mundo de ilhas, montanhas e cidades cheias de segredos.',
    coverImage: 'images/01_capa_alem_do_horizonte.png',
    rating: 9.6,
  },
  {
    title: 'Táticas de Valoria',
    genre: 'Estratégia por turnos',
    description: 'Comande um exército de guerreiros mágicos em batalhas estratégicas por turnos.',
    coverImage: 'images/01_capa_tatica_de_valoria.png',
    rating: 8.8,
  },
  {
    title: 'Arena da Queda Estelar',
    genre: 'Jogos gratuitos',
    description: 'Participe de batalhas online em arenas futuristas contra jogadores do mundo inteiro.',
    coverImage: 'images/01_capa_arena_da_queda_estelar.png',
    rating: 8.5,
  },
  {
    title: 'O Último Herdeiro do Dragão',
    genre: 'RPG',
    description: 'Descubra seus poderes ancestrais e enfrente criaturas lendárias.',
    coverImage: 'images/oUltimo-herdeiroDo-dragao-capa.jpg',
    rating: 9.5,
  },
  {
    title: 'Projeto: Hora Zero',
    genre: 'Ação',
    description: 'Enfrente uma organização militar em missões intensas e cheias de desafios.',
    coverImage: 'images/projeto_horazero-capa.jpg',
    rating: 8.9,
  },
  {
    title: 'Sonhos Ocultos',
    genre: 'Indie',
    description: 'Explore um universo surreal onde os sonhos escondem mistérios e perigos.',
    coverImage: 'images/sonhos_ocultos-capa.jpg',
    rating: 8.6,
  },
  {
    title: 'Reinos da Eternidade',
    genre: 'Estratégia',
    description: 'Construa seu reino, forme alianças e conquiste territórios em um mundo medieval.',
    coverImage: 'images/reinos_daEternidade-capa.jpg',
    rating: 9.2,
  },
  {
    title: 'Espírito Carmesim',
    genre: 'Anime',
    description: 'Desperte poderes espirituais e enfrente criaturas sobrenaturais em batalhas épicas.',
    coverImage: 'images/espirito_carmesim_capa.png',
    rating: 9.0,
  },
  {
    title: 'Destino de Shinra',
    genre: 'JRPG',
    description: 'Acompanhe um jovem guerreiro em uma jornada para mudar o destino de seu povo.',
    coverImage: 'images/destino_de_shinra_capa.png',
    rating: 9.3,
  },
  {
    title: 'Fúria do Ceifador',
    genre: 'Hack and Slash',
    description: 'Controle um guerreiro sobrenatural em combates rápidos contra criaturas das trevas.',
    coverImage: 'images/furia_do_ceifador_capa.png',
    rating: 8.7,
  },
  {
    title: 'Terras Selvagens: Reino Perdido',
    genre: 'Mundo aberto',
    description: 'Sobreviva em uma terra desconhecida repleta de ruínas e criaturas perigosas.',
    coverImage: 'images/terras_selvagens_capa.png',
    rating: 9.4,
  },
  {
    title: 'Comando Eterno',
    genre: 'Estratégia por turnos',
    description: 'Organize tropas e utilize habilidades especiais para vencer batalhas futuristas.',
    coverImage: 'images/comando_eterno_capa.png',
    rating: 8.9,
  },
  {
    title: 'Reinos Místicos',
    genre: 'Jogos gratuitos',
    description: 'Explore um mundo mágico, complete missões e enfrente criaturas fantásticas.',
    coverImage: 'images/reinos_misticos_capa.png',
    rating: 8.4,
  },
  {
    title: 'Lendas de Aetheria',
    genre: 'RPG',
    description: 'Viva uma aventura fantástica repleta de magia, monstros e escolhas importantes.',
    coverImage: 'images/lendas_de_aetheria_capa.png',
    rating: 9.1,
  },
  {
    title: 'Guerra Neon',
    genre: 'Ação',
    description: 'Sobreviva a batalhas futuristas em uma metrópole dominada por gangues tecnológicas.',
    coverImage: 'images/guerra_neon_capa.png',
    rating: 9.2,
  },
  {
    title: 'Jardim Esquecido',
    genre: 'Indie',
    description: 'Restaure um jardim abandonado enquanto descobre sua história secreta.',
    coverImage: 'images/jardim_esquecido_capa.png',
    rating: 8.5,
  },
  {
    title: 'Conquista Galáctica',
    genre: 'Estratégia',
    description: 'Explore planetas, desenvolva tecnologias e conquiste o domínio do universo.',
    coverImage: 'images/conquista_galactica_capa.png',
    rating: 9.4,
  },
  {
    title: 'Guerreiros Celestiais',
    genre: 'Anime',
    description: 'Reúna heróis lendários para defender os céus de uma ameaça divina.',
    coverImage: 'images/guerreiros_celestiais-capa.jpg',
    rating: 9.1,
  },
  {
    title: 'Memórias Astrais',
    genre: 'JRPG',
    description: 'Reúna personagens com passados misteriosos para impedir o fim do universo.',
    coverImage: 'images/memoriasAstrais-capa.jpg',
    rating: 9.0,
  },
  {
    title: 'Lâminas Carmesins',
    genre: 'Hack and Slash',
    description: 'Domine técnicas de espada e enfrente inimigos em batalhas intensas.',
    coverImage: 'images/laminas-Carmesins-capa.jpg',
    rating: 8.8,
  },
  {
    title: 'Ecos do Desconhecido',
    genre: 'Mundo aberto',
    description: 'Investigue um mundo abandonado enquanto revela os mistérios de uma antiga civilização.',
    coverImage: 'images/ecosdo_desconhecido-capa.jpg',
    rating: 9.0,
  },
  {
    title: 'Heróis da Última Era',
    genre: 'Estratégia por turnos',
    description: 'Reúna heróis lendários e enfrente inimigos em combates táticos por turnos.',
    coverImage: 'images/herois_daultima-guerra-capa.jpg',
    rating: 8.7,
  },
  {
    title: 'Lutadores da Galáxia',
    genre: 'Jogos gratuitos',
    description: 'Escolha seu personagem e dispute combates intergalácticos em arenas competitivas.',
    coverImage: 'images/lutadores_dagalaxia-capa.jpg',
    rating: 8.6,
  },
];

async function main() {
  // Limpa os 3 jogos de teste anteriores para não duplicar
  await prisma.game.deleteMany();

  for (const game of games) {
    await prisma.game.create({
      data: game,
    });
  }

  console.log('Todos os 30 jogos foram inseridos no banco de dados com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro ao popular o banco:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });