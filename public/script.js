// =====================================================================
// FASE 1: INTRODUÇÃO (PARALLAX DO CENÁRIO + CABEÇA SEGUINDO O CURSOR)
// =====================================================================

const bgLayer = document.getElementById('layer-bg');
const charHead = document.getElementById('char-head');
const introScene = document.getElementById('intro-scene');
const storeWorld = document.getElementById('store-world');
const enterBtn = document.getElementById('enter-btn');
const backIntroButtons = document.querySelectorAll('#back-intro-btn, .back-intro-btn');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let bgCurrentX = 0, bgCurrentY = 0;
let headRotX = 0, headRotY = 0, headTiltZ = 0;
let isEntered = false;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateIntroScene() {
  if (!isEntered) {
    const normX = (mouseX / window.innerWidth - 0.5) * 2;
    const normY = (mouseY / window.innerHeight - 0.5) * 2;

    bgCurrentX += (-normX * 28 - bgCurrentX) * 0.06;
    bgCurrentY += (-normY * 16 - bgCurrentY) * 0.06;

    if (bgLayer) {
      bgLayer.style.transform = `translate3d(${bgCurrentX}px, ${bgCurrentY}px, 0) scale(1.06)`;
    }

    if (charHead) {
      const rect = charHead.getBoundingClientRect();
      const headCenterX = rect.left + rect.width * 0.48;
      const headCenterY = rect.top + rect.height * 0.25;

      const deltaX = Math.max(-1, Math.min(1, (mouseX - headCenterX) / (window.innerWidth * 0.5)));
      const deltaY = Math.max(-1, Math.min(1, (mouseY - headCenterY) / (window.innerHeight * 0.5)));

      headRotY += (deltaX * 18 - headRotY) * 0.08;
      headRotX += (-deltaY * 14 - headRotX) * 0.08;
      headTiltZ += (deltaX * 5 - headTiltZ) * 0.08;

      charHead.style.transform = `
        translate(-10%, -39%)
        scale(0.44)
        rotateX(${headRotX}deg)
        rotateY(${headRotY}deg)
        rotateZ(${headTiltZ}deg)
      `;
    }
  }
  requestAnimationFrame(animateIntroScene);
}
animateIntroScene();

// --- Partículas Bioluminescentes ---
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['94, 242, 214', '255, 140, 195'];

class Spore {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.8 + 1;
    this.speedY = -(Math.random() * 0.45 + 0.15);
    this.speedX = (Math.random() - 0.5) * 0.35;
    this.alpha = Math.random() * 0.65 + 0.2;
    this.rgb = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if (this.y < -10) {
      this.y = canvas.height + 10;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.rgb}, ${this.alpha})`;
    ctx.shadowBlur = 12;
    ctx.shadowColor = `rgb(${this.rgb})`;
    ctx.fill();
  }
}

for (let i = 0; i < 55; i++) particles.push(new Spore());

function animateParticles() {
  if (!isEntered) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => { p.update(); p.draw(); });
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// =====================================================================
// TRANSIÇÃO ENTRE FLORESTA E LOJA STEAM (BOTÃO OU SCROLL)
// =====================================================================

function enterStore(targetView = 'loja') {
  isEntered = true;
  introScene.classList.add('zoom-out');
  storeWorld.classList.add('active');
  switchPageView(targetView);
}

function returnToIntro() {
  isEntered = false;
  introScene.classList.remove('zoom-out');
  storeWorld.classList.remove('active');
}

enterBtn.addEventListener('click', () => enterStore('loja'));
backIntroButtons.forEach((button) => {
  button.addEventListener('click', returnToIntro);
});

document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    if (el.dataset.jump === 'conta') {
      window.location.href = 'login.html';
      return;
    }
    enterStore(el.dataset.jump);
  });
});

window.addEventListener('wheel', (e) => {
  if (e.deltaY > 20 && !isEntered) {
    enterStore('loja');
  } else if (e.deltaY < -35 && isEntered && storeWorld.scrollTop === 0) {
    returnToIntro();
  }
});

// =====================================================================
// FASE 2: MEGA-MENUS STEAM, CARROSSEL, VITRINE, LOGIN E BIBLIOTECA
// =====================================================================

const jogosCatalogo = [
  {
    id: 1,
    titulo: 'Crônicas do Reino Esquecido',
    categoria: 'RPG',
    preco: 32.80,
    descricao: 'RPG de turno com mundo aberto e escolhas que mudam a história.',
    imagem: 'images/cronicas-do-reino-esquecido_capa.jpg',
    imagens: ['images/cronicas-do-reino-esquecido_capa.jpg', 'images/cronicas-do-reino-esquecido_cena1.jpg', 'images/cronicas-do-reino-esquecido_cena2.jpg', 'images/cronicas-do-reino-esquecido_cena3.jpg'],
  },
  {
    id: 2,
    titulo: 'Sombras de Aethelgard',
    categoria: 'Ação',
    preco: 59.90,
    descricao: 'Combate frenético em masmorras sombrias com chefes desafiadores.',
    imagem: 'images/sombras-de-aethrlgard-capa.jpg',
    imagens: ['images/sombras-de-aethrlgard-capa.jpg', 'images/sombras-de-aethrlgard-cena1.jpg', 'images/sombras-de-aethrlgard-cena2.jpg', 'images/sombras-de-aethrlgard-cena3.jpg'],
  },
  {
    id: 3,
    titulo: 'Além do Silêncio',
    categoria: 'Indie',
    preco: 34.90,
    descricao: 'Resolva enigmas em uma aventura emocional por um mundo misteriosamente vazio.',
    imagem: 'images/alem-do-silencio-capa.jpg',
    imagens: ['images/alem-do-silencio-capa.jpg', 'images/alem-do-silencio-cena1.jpg', 'images/alem-do-silencio-cena2.jpg', 'images/alem-do-silencio-cena3.jpg'],
  },
  {
    id: 4,
    titulo: 'Império das Sombras',
    categoria: 'Estratégia',
    preco: 59.90,
    descricao: 'Lidere um império secreto e domine nações usando inteligência e espionagem',
    imagem: 'images/imperio-das-sombras-capa.jpg',
    imagens: ['images/imperio-das-sombras-capa.jpg', 'images/imperio-das-sombras-cena1.jpg', 'images/imperio-das-sombras-cena2.jpg', 'images/imperio-das-sombras-cena3.jpg'],
  },
  {
    id: 5,
    titulo: 'Tomoyo: Destino Eterno',
    categoria: 'Anime',
    preco: 32.60,
    descricao: 'Acompanhe uma jovem guerreira que precisa proteger seu mundo de uma antiga maldição.',
    imagem: 'images/tomoyo-destinoEterno-capa.jpg',
    imagens: ['images/tomoyo-destinoEterno-capa.jpg', 'images/tomoyo-destinoEterno-cena1.jpg', 'images/tomoyo-destinoEterno-cena2.jpg', 'images/tomoyo-destinoEterno-cena3.jpg'],
  },
  {
    id: 6,
    titulo: 'Ecos de Sakura',
    categoria: 'JRPG',
    preco: 119.90,
    descricao: 'Viaje por um reino inspirado no Japão feudal em busca de espíritos lendários.',
    imagem: 'images/01_capa_ecos_de_sakura.png',
    imagens: ['images/01_capa_ecos_de_sakura.png', 'images/02_cena_santuario_das_mil_lanternas.png', 'images/03_cena_bambus_amaldicoado.png', 'images/04_cena_batalha_espirito_sakura.png'],
  },
  {
    id: 7,
    titulo: 'Lâmina do Oblívio',
    categoria: 'Hack and Slash',
    preco: 69.90,
    descricao: 'Enfrente hordas de yokais utilizando uma espada com poderes proibidos.',
    imagem: 'images/01_capa_lamina_do_oblivio.png',
    imagens: ['images/01_capa_lamina_do_oblivio.png', 'images/02_cena_mercado_de_almas.png', 'images/03_cena_ruinas_arcanas.png', 'images/04_cena_duelo_senhor_yokai.png'],
  },
  {
    id: 8,
    titulo: 'Além do Horizonte',
    categoria: 'Mundo aberto',
    preco: 149.90,
    descricao: 'Explore um vasto mundo de ilhas, montanhas e cidades cheias de segredos.',
    imagem: 'images/01_capa_alem_do_horizonte.png',
    imagens: ['images/01_capa_alem_do_horizonte.png', 'images/02_cena_ilhas_flutuantes.png', 'images/03_cena_cidade_suspensa.png', 'images/04_cena_vale_montanhoso.png'],
  },
  {
    id: 9,
    titulo: 'Táticas de Valoria',
    categoria: 'Estratégia por turnos',
    preco: 59.90,
    descricao: 'Comande um exército de guerreiros mágicos em batalhas estratégicas por turnos.',
    imagem: 'images/01_capa_tatica_de_valoria.png',
    imagens: ['images/01_capa_tatica_de_valoria.png', 'images/02_cena_batalha_planicie.png', 'images/03_cena_ruinas_arcanas.png', 'images/04_cena_cerco_castelo.png'],
  },
  {
    id: 10,
    titulo: 'Arena da Queda Estelar',
    categoria: 'Jogos gratuitos',
    preco: 0,
    descricao: 'Participe de batalhas online em arenas futuristas contra jogadores do mundo inteiro.',
    imagem: 'images/01_capa_arena_da_queda_estelar.png',
    imagens: ['images/01_capa_arena_da_queda_estelar.png', 'images/02_cena_combate_metrópole.png', 'images/03_cena_canion_neon.png', 'images/04_cena_final_ultima_equipe.png'],
  },
  {
    id: 11,
    titulo: 'O Último Herdeiro do Dragão',
    categoria: 'RPG',
    preco: 149.90,
    descricao: 'Descubra seus poderes ancestrais e enfrente criaturas lendárias.',
    imagem: 'images/oUltimo-herdeiroDo-dragao-capa.jpg',
    imagens: ['images/oUltimo-herdeiroDo-dragao-capa.jpg', 'images/oUltimo-herdeiroDo-dragao-cena1.jpg', 'images/oUltimo-herdeiroDo-dragao-cena2.jpg', 'images/oUltimo-herdeiroDo-dragao-cena3.jpg'],
  },
  {
    id: 12,
    titulo: 'Projeto: Hora Zero',
    categoria: 'Ação',
    preco: 49.90,
    descricao: 'Enfrente uma organização militar em missões intensas e cheias de desafios.',
    imagem: 'images/projeto_horazero-capa.jpg',
    imagens: ['images/projeto_horazero-capa.jpg', 'images/projeto_horazero-cena1.jpg', 'images/projeto_horazero-cena2.jpg', 'images/projeto_horazero-cena3.jpg'],
  },
  {
    id: 13,
    titulo: 'Sonhos Ocultos',
    categoria: 'Indie',
    preco: 29.90,
    descricao: 'Explore um universo surreal onde os sonhos escondem mistérios e perigos.',
    imagem: 'images/sonhos_ocultos-capa.jpg',
    imagens: ['images/sonhos_ocultos-capa.jpg', 'images/sonhos_ocultos-cena1.jpg', 'images/sonhos_ocultos-cena2.jpg', 'images/sonhos_ocultos-cena3.jpg'],
  },
  {
    id: 14,
    titulo: 'Reinos da Eternidade',
    categoria: 'Estratégia',
    preco: 89.90,
    descricao: 'Construa seu reino, forme alianças e conquiste territórios em um mundo medieval.',
    imagem: 'images/reinos_daEternidade-capa.jpg',
    imagens: ['images/reinos_daEternidade-capa.jpg', 'images/reinos_daEternidade-cena1.jpg', 'images/reinos_daEternidade-cena2.jpg', 'images/reinos_daEternidade-cena3.jpg'],
  },
  {
    id: 15,
    titulo: 'Espírito Carmesim',
    categoria: 'Anime',
    preco: 59.90,
    descricao: 'Desperte poderes espirituais e enfrente criaturas sobrenaturais em batalhas épicas.',
    imagem: 'images/espirito_carmesim_capa.png',
    imagens: ['images/espirito_carmesim_capa.png', 'images/espirito_carmesim_cena1.png', 'images/espirito_carmesim_cena2.png', 'images/espirito_carmesim_cena3.png'],
  },
  {
    id: 16,
    titulo: 'Destino de Shinra',
    categoria: 'JRPG',
    preco: 109.90,
    descricao: 'Acompanhe um jovem guerreiro em uma jornada para mudar o destino de seu povo.',
    imagem: 'images/destino_de_shinra_capa.png',
    imagens: ['images/destino_de_shinra_capa.png', 'images/destino_de_shinra_cena1.png', 'images/destino_de_shinra_cena2.png', 'images/destino_de_shinra_cena3.png'],
  },
  {
    id: 17,
    titulo: 'Fúria do Ceifador',
    categoria: 'Hack and Slash',
    preco: 49.90,
    descricao: 'Controle um guerreiro sobrenatural em combates rápidos contra criaturas das trevas.',
    imagem: 'images/furia_do_ceifador_capa.png',
    imagens: ['images/furia_do_ceifador_capa.png', 'images/furia_do_ceifador_cena1.png', 'images/furia_do_ceifador_cena2.png', 'images/furia_do_ceifador_cena3.png'],
  },
  {
    id: 18,
    titulo: 'Terras Selvagens: Reino Perdido',
    categoria: 'Mundo aberto',
    preco: 119.90,
    descricao: 'Sobreviva em uma terra desconhecida repleta de ruínas e criaturas perigosas.',
    imagem: 'images/terras_selvagens_capa.png',
    imagens: ['images/terras_selvagens_capa.png', 'images/terras_selvagens_cena1.png', 'images/terras_selvagens_cena2.png', 'images/terras_selvagens_cena3.png'],
  },
  {
    id: 19,
    titulo: 'Comando Eterno',
    categoria: 'Estratégia por turnos',
    preco: 74.90,
    descricao: 'Organize tropas e utilize habilidades especiais para vencer batalhas futuristas.',
    imagem: 'images/comando_eterno_capa.png',
    imagens: ['images/comando_eterno_capa.png', 'images/comando_eterno_cena1.png', 'images/comando_eterno_cena2.png', 'images/comando_eterno_cena3.png'],
  },
  {
    id: 20,
    titulo: 'Reinos Místicos',
    categoria: 'Jogos gratuitos',
    preco: 0,
    descricao: 'Explore um mundo mágico, complete missões e enfrente criaturas fantásticas.',
    imagem: 'images/reinos_misticos_capa.png',
    imagens: ['images/reinos_misticos_capa.png', 'images/reinos_misticos_cena1.png', 'images/reinos_misticos_cena2.png', 'images/reinos_misticos_cena3.png'],
  },
  {
    id: 21,
    titulo: 'Lendas de Aetheria',
    categoria: 'RPG',
    preco: 99.90,
    descricao: 'Viva uma aventura fantástica repleta de magia, monstros e escolhas importantes.',
    imagem: 'images/lendas_de_aetheria_capa.png',
    imagens: ['images/lendas_de_aetheria_capa.png', 'images/lendas_de_aetheria_cena1.png', 'images/lendas_de_aetheria_cena2.png', 'images/lendas_de_aetheria_cena3.png'],
  },
  {
    id: 22,
    titulo: 'Guerra Neon',
    categoria: 'Ação',
    preco: 39.90,
    descricao: 'Sobreviva a batalhas futuristas em uma metrópole dominada por gangues tecnológicas.',
    imagem: 'images/guerra_neon_capa.jpg',
    imagens: ['images/guerra_neon_capa.jpg', 'images/guerra_neon_cena1.png', 'images/guerra_neon_cena2.png', 'images/guerra_neon_cena3.png'],
  },
  {
    id: 23,
    titulo: 'Jardim Esquecido',
    categoria: 'Indie',
    preco: 24.90,
    descricao: 'Restaure um jardim abandonado enquanto descobre sua história secreta.',
    imagem: 'images/jardim_esquecido_capa.png',
    imagens: ['images/jardim_esquecido_capa.png', 'images/jardim_esquecido_cena1.png', 'images/jardim_esquecido_cena2.png', 'images/jardim_esquecido_cena3.png'],
  },
  {
    id: 24,
    titulo: 'Conquista Galáctica',
    categoria: 'Estratégia',
    preco: 119.90,
    descricao: 'Explore planetas, desenvolva tecnologias e conquiste o domínio do universo.',
    imagem: 'images/conquista_galactica_capa.png',
    imagens: ['images/conquista_galactica_capa.png', 'images/conquista_galactica_cena1.png', 'images/conquista_galactica_cena2.png', 'images/conquista_galactica_cena3.png'],
  },
  {
    id: 25,
    titulo: 'Guerreiros Celestiais',
    categoria: 'Anime',
    preco: 99.90,
    descricao: 'Reúna heróis lendários para defender os céus de uma ameaça divina.',
    imagem: 'images/guerreiros_celestiais-capa.jpg',
    imagens: ['images/guerreiros_celestiais-capa.jpg', 'images/guerreiros_celestiais-cena1.jpg', 'images/guerreiros_celestiais-cena2.jpg', 'images/guerreiros_celestiais-cena3.jpg'],
  },
  {
    id: 26,
    titulo: 'Memórias Astrais',
    categoria: 'JRPG',
    preco: 89.90,
    descricao: 'Reúna personagens com passados misteriosos para impedir o fim do universo.',
    imagem: 'images/memoriasAstrais-capa.jpg',
    imagens: ['images/memoriasAstrais-capa.jpg', 'images/memoriasAstrais-cena1.jpg', 'images/memoriasAstrais-cena2.jpg', 'images/memoriasAstrais-cena3.jpg'],
  },
  {
    id: 27,
    titulo: 'Lâminas Carmesins',
    categoria: 'Hack and Slash',
    preco: 59.90,
    descricao: 'Domine técnicas de espada e enfrente inimigos em batalhas intensas.',
    imagem: 'images/laminas-Carmesins-capa.jpg',
    imagens: ['images/laminas-Carmesins-capa.jpg', 'images/laminas-Carmesins-cena1.jpg', 'images/laminas-Carmesins-cena2.jpg', 'images/laminas-Carmesins-cena3.jpg'],
  },
  {
    id: 28,
    titulo: 'Ecos do Desconhecido',
    categoria: 'Mundo aberto',
    preco: 79.90,
    descricao: 'Investigue um mundo abandonado enquanto revela os mistérios de uma antiga civilização.',
    imagem: 'images/ecosdo_desconhecido-capa.jpg',
    imagens: ['images/ecosdo_desconhecido-capa.jpg', 'images/ecosdo_desconhecido-cena1.jpg', 'images/ecosdo_desconhecido-cena2.jpg', 'images/ecosdo_desconhecido-cena3.jpg'],
  },
  {
    id: 29,
    titulo: 'Heróis da Última Era',
    categoria: 'Estratégia por turnos',
    preco: 49.90,
    descricao: 'Reúna heróis lendários e enfrente inimigos em combates táticos por turnos.',
    imagem: 'images/herois_daultima-guerra-capa.jpg',
    imagens: ['images/herois_daultima-guerra-capa.jpg', 'images/herois_daultima-guerra-cena1.jpg', 'images/herois_daultima-guerra-cena2.jpg', 'images/herois_daultima-guerra-cena3.jpg'],
  },
  {
    id: 30,
    titulo: 'Lutadores da Galáxia',
    categoria: 'Jogos gratuitos',
    preco: 0,
    descricao: 'Escolha seu personagem e dispute combates intergalácticos em arenas competitivas.',
    imagem: 'images/lutadores_dagalaxia-capa.jpg',
    imagens: ['images/lutadores_dagalaxia-capa.jpg', 'images/lutadores_dagalaxia-cena1.jpg', 'images/lutadores_dagalaxia-cena2.jpg', 'images/lutadores_dagalaxia-cena3.jpg'],
  },
];

let filtroAtual = { busca: '', genero: '', preco: 'todos' };
let featuredIndex = 0;

const getUsuario = () => JSON.parse(localStorage.getItem('nebula_usuario'));
const getBiblioteca = () => JSON.parse(localStorage.getItem('nebula_biblioteca')) ?? [];

const formatarPreco = (valor) =>
  valor === 0 ? 'Grátis para Jogar' : valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// --- Alternar Views Globais (LOJA, BIBLIOTECA, PERFIL, SOBRE) ---
function switchPageView(viewName) {
  closeMegaMenus();
  document.querySelectorAll('.global-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.page-view').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  if (viewName === 'biblioteca') renderBiblioteca();
  if (viewName === 'perfil') renderPerfil();
}

document.querySelectorAll('[data-view]').forEach((el) => {
  el.addEventListener('click', () => switchPageView(el.dataset.view));
});

// --- Lógica dos Mega-Menus Dropdown da Barra Azul ---
const triggers = document.querySelectorAll('.dropdown-trigger');
const megaPanels = document.querySelectorAll('.mega-panel');
const storeNavWrapper = document.querySelector('.store-nav-wrapper');

function closeMegaMenus() {
  triggers.forEach((t) => t.classList.remove('active'));
  megaPanels.forEach((p) => p.classList.remove('open'));
}

triggers.forEach((trigger) => {
  const openMenu = () => {
    const targetId = `menu-${trigger.dataset.menu}`;
    triggers.forEach((t) => t.classList.toggle('active', t === trigger));
    megaPanels.forEach((p) => p.classList.toggle('open', p.id === targetId));
  };

  trigger.addEventListener('mouseenter', openMenu);
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isAlreadyOpen = trigger.classList.contains('active');
    closeMegaMenus();
    if (!isAlreadyOpen) openMenu();
  });
});

storeNavWrapper.addEventListener('mouseleave', closeMegaMenus);
document.addEventListener('click', (e) => {
  if (!storeNavWrapper.contains(e.target)) closeMegaMenus();
});

// Cliques nos itens dentro dos Mega-Menus aplicam filtros na Vitrine
document.querySelectorAll('[data-filter-genre]').forEach((el) => {
  el.addEventListener('click', () => {
    filtroAtual.genero = el.dataset.filterGenre;
    filtroAtual.preco = 'todos';
    switchPageView('loja');
    renderVitrine();
  });
});

document.querySelectorAll('[data-filter-type]').forEach((el) => {
  el.addEventListener('click', () => {
    filtroAtual.preco = el.dataset.filterType;
    filtroAtual.genero = '';
    switchPageView('loja');
    renderVitrine();
  });
});

// --- Carrossel "Recomendados e em Destaque" ---
function renderFeaturedCarousel() {
  const jogo = jogosCatalogo[featuredIndex];
  const imagemPrincipal = document.getElementById('feat-main-img');
  const miniaturas = document.querySelectorAll('.feat-thumbs img');
  imagemPrincipal.src = jogo.imagem;
  imagemPrincipal.alt = `Capa de ${jogo.titulo}`;
  miniaturas.forEach((miniatura, indice) => {
    const imagem = jogo.imagens[indice] || jogo.imagem;
    miniatura.src = imagem;
    miniatura.alt = indice === 0 ? `Capa de ${jogo.titulo}` : `Cena ${indice} de ${jogo.titulo}`;
    miniatura.onclick = () => {
      imagemPrincipal.src = imagem;
      imagemPrincipal.alt = miniatura.alt;
    };
  });
  document.getElementById('feat-title').textContent = jogo.titulo;
  document.getElementById('feat-desc').textContent = `${jogo.categoria} • ${jogo.descricao}`;
  document.getElementById('feat-price').textContent = formatarPreco(jogo.preco);

  const actionBtn = document.getElementById('feat-action-btn');
  const jaPossui = getBiblioteca().some((b) => b.id === jogo.id);

  if (jaPossui) {
    actionBtn.textContent = 'Na Biblioteca ✓';
    actionBtn.disabled = true;
  } else {
    actionBtn.disabled = false;
    actionBtn.textContent = jogo.preco === 0 ? 'Resgatar' : 'Comprar';
    actionBtn.onclick = () => iniciarAquisicao(jogo);
  }
}

document.getElementById('prev-featured').addEventListener('click', () => {
  featuredIndex = (featuredIndex - 1 + jogosCatalogo.length) % jogosCatalogo.length;
  renderFeaturedCarousel();
});

document.getElementById('next-featured').addEventListener('click', () => {
  featuredIndex = (featuredIndex + 1) % jogosCatalogo.length;
  renderFeaturedCarousel();
});

// --- Busca na barra azul ---
const campoBusca = document.getElementById('campo-busca');
document.getElementById('steam-search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  filtroAtual.busca = campoBusca.value.toLowerCase().trim();
  switchPageView('loja');
  renderVitrine();
});

campoBusca.addEventListener('input', () => {
  filtroAtual.busca = campoBusca.value.toLowerCase().trim();
  renderVitrine();
});

document.getElementById('reset-filters-btn').addEventListener('click', () => {
  filtroAtual = { busca: '', genero: '', preco: 'todos' };
  campoBusca.value = '';
  renderVitrine();
});

// --- Modal de Compra / Login ---
const modal = document.getElementById('store-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalConfirm = document.getElementById('modal-confirm');

document.getElementById('modal-cancel').addEventListener('click', () => modal.classList.add('hidden'));

function iniciarAquisicao(jogo) {
  const usuario = getUsuario();

  if (!usuario) {
    modalTitle.textContent = 'Iniciar Sessão Necessário';
    modalDesc.textContent = `Para adquirir "${jogo.titulo}", inicia sessão ou cria uma conta gratuita primeiro.`;
    modalConfirm.textContent = 'Iniciar sessão';
    modalConfirm.onclick = () => {
      window.location.href = 'login.html';
    };
    modal.classList.remove('hidden');
    return;
  }

  modalTitle.textContent = jogo.preco === 0 ? 'Resgatar Jogo Gratuito' : 'Confirmar Compra';
  modalDesc.textContent =
    jogo.preco === 0
      ? `Adicionar "${jogo.titulo}" gratuitamente à tua biblioteca?`
      : `Confirmar a compra de "${jogo.titulo}" por ${formatarPreco(jogo.preco)}?`;

  modalConfirm.textContent = jogo.preco === 0 ? 'Resgatar' : 'Comprar';
  modalConfirm.onclick = () => {
    const biblioteca = getBiblioteca();
    if (!biblioteca.some((item) => item.id === jogo.id)) {
      biblioteca.push(jogo);
      localStorage.setItem('nebula_biblioteca', JSON.stringify(biblioteca));
    }
    modal.classList.add('hidden');
    atualizarEstadoUsuario();
    renderFeaturedCarousel();
    renderVitrine();
  };

  modal.classList.remove('hidden');
}

// --- Renderização dos Cards de Jogos ---
function criarCardSteam(jogo, modoBiblioteca = false) {
  const jaPossui = modoBiblioteca || getBiblioteca().some((item) => item.id === jogo.id);

  const card = document.createElement('article');
  card.className = 'steam-game-card';

  const img = document.createElement('img');
  img.src = jogo.imagem;
  img.alt = jogo.titulo;

  const content = document.createElement('div');
  content.className = 'card-content';

  const genre = document.createElement('span');
  genre.className = 'card-genre';
  genre.textContent = jogo.categoria;

  const title = document.createElement('h4');
  title.textContent = jogo.titulo;

  const desc = document.createElement('p');
  desc.textContent = jogo.descricao;

  const footer = document.createElement('div');
  footer.className = 'card-footer-bar';

  const price = document.createElement('span');
  price.className = jogo.preco === 0 ? 'price-text free' : 'price-text';
  price.textContent = modoBiblioteca ? 'Na Biblioteca' : formatarPreco(jogo.preco);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-steam-green';

  if (modoBiblioteca) {
    btn.textContent = 'Jogar ▶';
    btn.onclick = () => alert(`Iniciando "${jogo.titulo}"... Divirta-se!`);
  } else if (jaPossui) {
    btn.textContent = 'Na Biblioteca ✓';
    btn.disabled = true;
  } else {
    btn.textContent = jogo.preco === 0 ? 'Resgatar' : 'Comprar';
    btn.onclick = () => iniciarAquisicao(jogo);
  }

  footer.append(price, btn);
  content.append(genre, title, desc, footer);
  card.append(img, content);

  return card;
}

function renderVitrine() {
  const grid = document.getElementById('vitrine-grid');
  const label = document.getElementById('active-filter-label');

  const filtrados = jogosCatalogo.filter((j) => {
    const okBusca = j.titulo.toLowerCase().includes(filtroAtual.busca);
    const okGenero = filtroAtual.genero === '' || j.categoria === filtroAtual.genero;
    const okPreco =
      filtroAtual.preco === 'todos' ||
      (filtroAtual.preco === 'gratis' && j.preco === 0) ||
      (filtroAtual.preco === 'pagos' && j.preco > 0);
    return okBusca && okGenero && okPreco;
  });

  const descFiltro = [];
  if (filtroAtual.genero) descFiltro.push(`Categoria: ${filtroAtual.genero}`);
  if (filtroAtual.preco === 'gratis') descFiltro.push('Apenas Gratuitos');
  if (filtroAtual.preco === 'pagos') descFiltro.push('Jogos Pagos');
  if (filtroAtual.busca) descFiltro.push(`Busca: "${filtroAtual.busca}"`);
  label.textContent = descFiltro.length ? descFiltro.join(' • ') : 'Exibindo: Todos os jogos';

  grid.replaceChildren(...filtrados.map((j) => criarCardSteam(j, false)));
}

function renderBiblioteca() {
  const grid = document.getElementById('biblioteca-grid');
  const msg = document.getElementById('biblioteca-msg');
  const bibliotecaSalva = getBiblioteca();
  const biblioteca = bibliotecaSalva.map((jogoSalvo) =>
    jogosCatalogo.find((jogo) => jogo.id === jogoSalvo.id) || jogoSalvo
  );

  if (biblioteca.length === 0) {
    msg.textContent = 'A tua biblioteca ainda está vazia. Vai até à Loja para resgatar ou comprar jogos!';
    grid.replaceChildren();
    return;
  }

  msg.textContent = `Tens ${biblioteca.length} jogo(s) na tua conta:`;
  grid.replaceChildren(...biblioteca.map((j) => criarCardSteam(j, true)));
}

// --- Estado do Utilizador (Conectado com login.html e cadastro.html) ---
function atualizarEstadoUsuario() {
  const usuario = getUsuario();
  const biblioteca = getBiblioteca();

  document.getElementById('lib-count').textContent = biblioteca.length;

  const headerBtn = document.getElementById('header-auth-btn');
  const topPill = document.getElementById('top-auth-pill');

  if (usuario) {
    headerBtn.textContent = `👤 ${usuario.nome} (Sair)`;
    headerBtn.onclick = (e) => {
      e.preventDefault();
      localStorage.removeItem('nebula_usuario');
      localStorage.removeItem('nebula_token');
      atualizarEstadoUsuario();
      renderFeaturedCarousel();
      renderVitrine();
      renderPerfil();
    };
    topPill.textContent = usuario.nome.toLowerCase();
  } else {
    headerBtn.textContent = 'iniciar sessão';
    headerBtn.onclick = () => { window.location.href = 'login.html'; };
    topPill.textContent = 'iniciar sessão';
    topPill.onclick = () => { window.location.href = 'login.html'; };
  }
}

// Se o utilizador acabou de fazer login/cadastro e voltou para index.html#loja, entra direto na loja
if (window.location.hash === '#loja') {
  enterStore('loja');
} else if (window.location.hash === '#biblioteca') {
  enterStore('biblioteca');
} else if (window.location.hash === '#perfil') {
  enterStore('perfil');
} else if (window.location.hash === '#sobre') {
  enterStore('sobre');
}

// =====================================================================
// COMUNIDADE & BUSCAR AMIGOS NA ABA PERFIL
// =====================================================================
const jogadoresComunidade = [
  { id: 'u1', nome: 'Kaelen_Shadow', nick: '@kaelen', titulo: 'Mestre dos RPGs', status: 'online', atividade: 'Jogando Crônicas do Reino Esquecido', avatar: 'images/cronicas-do-reino-esquecido_capa.jpg' },
  { id: 'u2', nome: 'SakuraBlade', nick: '@sakurablade', titulo: 'Lenda da Nebula', status: 'online', atividade: 'Jogando Ecos de Sakura', avatar: 'images/01_capa_ecos_de_sakura.png' },
  { id: 'u3', nome: 'DracoVanguard', nick: '@dracovg', titulo: 'Caçador de Relíquias', status: 'online', atividade: 'Online na Loja', avatar: 'images/oUltimo-herdeiroDo-dragao-capa.jpg' },
  { id: 'u4', nome: 'Luna_Indie', nick: '@lunaindie', titulo: 'Colecionador Indie', status: 'offline', atividade: 'Visto por último há 2h', avatar: 'images/jardim_esquecido_capa.png' },
  { id: 'u5', nome: 'ZeroHour_BR', nick: '@zerohour', titulo: 'Estrategista Supremo', status: 'online', atividade: 'Jogando Projeto: Hora Zero', avatar: 'images/projeto_horazero-capa.jpg' },
  { id: 'u6', nome: 'AetheriaMage', nick: '@aetheria', titulo: 'Explorador Iniciante', status: 'offline', atividade: 'Visto por último ontem', avatar: 'images/lendas_de_aetheria_capa.png' },
  { id: 'u7', nome: 'Shinra_Sora', nick: '@shinrasora', titulo: 'Mestre dos RPGs', status: 'online', atividade: 'Jogando Destino de Shinra', avatar: 'images/destino_de_shinra_capa.png' },
  { id: 'u8', nome: 'NeonReaper', nick: '@neonreaper', titulo: 'Caçador de Relíquias', status: 'online', atividade: 'Jogando Arena da Queda Estelar', avatar: 'images/01_capa_arena_da_queda_estelar.png' },
];

const getRelacoesAmigos = () => JSON.parse(localStorage.getItem('nebula_amigos')) ?? [];
const salvarRelacoesAmigos = (lista) => localStorage.setItem('nebula_amigos', JSON.stringify(lista));

function enviarPedidoAmizade(jogador) {
  const usuario = getUsuario();
  if (!usuario) {
    modalTitle.textContent = 'Iniciar Sessão Necessário';
    modalDesc.textContent = `Para enviar um pedido de amizade para "${jogador.nome}", inicie sessão na sua conta primeiro.`;
    modalConfirm.textContent = 'Iniciar sessão';
    modalConfirm.onclick = () => { window.location.href = 'login.html'; };
    modal.classList.remove('hidden');
    return;
  }

  const relacoes = getRelacoesAmigos();
  if (relacoes.some((r) => r.id === jogador.id)) return;

  relacoes.push({
    ...jogador,
    estado: 'pendente', // 'pendente' ou 'aceito'
  });
  salvarRelacoesAmigos(relacoes);
  renderPerfil();
}

function aceitarPedidoSimulado(jogadorId) {
  const relacoes = getRelacoesAmigos();
  const alvo = relacoes.find((r) => r.id === jogadorId);
  if (alvo) {
    alvo.estado = 'aceito';
    salvarRelacoesAmigos(relacoes);
    renderPerfil();
  }
}

function removerAmigoOuPedido(jogadorId) {
  const relacoes = getRelacoesAmigos().filter((r) => r.id !== jogadorId);
  salvarRelacoesAmigos(relacoes);
  renderPerfil();
}

function renderComunidadeEAmigos() {
  const termo = (document.getElementById('buscar-jogador-input')?.value || '').toLowerCase().trim();
  const relacoes = getRelacoesAmigos();
  const listaBuscaEl = document.getElementById('lista-jogadores-busca');
  const listaAmigosEl = document.getElementById('lista-meus-amigos');
  const labelBusca = document.getElementById('busca-jogadores-label');

  // Filtrar jogadores da comunidade
  const encontrados = jogadoresComunidade.filter(
    (j) => j.nome.toLowerCase().includes(termo) || j.nick.toLowerCase().includes(termo)
  );

  labelBusca.textContent = termo
    ? `RESULTADOS PARA "${termo.toUpperCase()}" (${encontrados.length})`
    : 'JOGADORES SUGERIDOS NA NEBULA';

  if (encontrados.length === 0) {
    listaBuscaEl.innerHTML = '<p class="sub-info-text" style="margin:0; font-size:0.78rem;">Nenhum jogador encontrado com esse nome.</p>';
  } else {
    listaBuscaEl.replaceChildren(
      ...encontrados.map((jogador) => {
        const relacao = relacoes.find((r) => r.id === jogador.id);
        const row = document.createElement('div');
        row.className = `friend-row-card ${jogador.status}`;

        const meta = document.createElement('div');
        meta.className = 'friend-user-meta';

        const img = document.createElement('img');
        img.src = jogador.avatar;
        img.alt = jogador.nome;
        img.className = 'friend-mini-avatar';

        const info = document.createElement('div');
        info.className = 'friend-text-info';
        const strong = document.createElement('strong');
        strong.textContent = `${jogador.nome} (${jogador.nick})`;
        const span = document.createElement('span');
        span.className = jogador.status === 'online' ? 'friend-status-online' : '';
        span.textContent = `${jogador.titulo} • ${jogador.atividade}`;

        info.append(strong, span);
        meta.append(img, info);

        const actions = document.createElement('div');
        actions.className = 'friend-actions-wrap';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-friend-small';

        if (!relacao) {
          btn.classList.add('btn-friend-add');
          btn.textContent = '+ Pedir Amizade';
          btn.onclick = () => enviarPedidoAmizade(jogador);
        } else if (relacao.estado === 'pendente') {
          btn.classList.add('btn-friend-pending');
          btn.textContent = 'Pedido Enviado ✓';
          btn.disabled = true;
        } else {
          btn.classList.add('btn-friend-pending');
          btn.textContent = 'Amigo ✓';
          btn.disabled = true;
        }

        actions.append(btn);
        row.append(meta, actions);
        return row;
      })
    );
  }

  // Renderizar Meus Amigos & Pedidos Pendentes
  if (relacoes.length === 0) {
    listaAmigosEl.innerHTML = '<p class="sub-info-text" style="margin:0; font-size:0.78rem;">Você ainda não enviou pedidos de amizade. Busque jogadores acima!</p>';
  } else {
    listaAmigosEl.replaceChildren(
      ...relacoes.map((amigo) => {
        const row = document.createElement('div');
        row.className = `friend-row-card ${amigo.status}`;

        const meta = document.createElement('div');
        meta.className = 'friend-user-meta';

        const img = document.createElement('img');
        img.src = amigo.avatar;
        img.alt = amigo.nome;
        img.className = 'friend-mini-avatar';

        const info = document.createElement('div');
        info.className = 'friend-text-info';
        const strong = document.createElement('strong');
        strong.textContent = amigo.nome;
        const span = document.createElement('span');
        span.className = amigo.estado === 'aceito' && amigo.status === 'online' ? 'friend-status-online' : '';
        span.textContent =
          amigo.estado === 'pendente'
            ? '⏳ Aguardando aceitação do pedido...'
            : `● ${amigo.atividade}`;

        info.append(strong, span);
        meta.append(img, info);

        const actions = document.createElement('div');
        actions.className = 'friend-actions-wrap';

        if (amigo.estado === 'pendente') {
          const btnSimularAceite = document.createElement('button');
          btnSimularAceite.type = 'button';
          btnSimularAceite.className = 'btn-friend-small btn-friend-accept';
          btnSimularAceite.title = 'Simular que o jogador aceitou seu pedido';
          btnSimularAceite.textContent = 'Aceitar';
          btnSimularAceite.onclick = () => aceitarPedidoSimulado(amigo.id);
          actions.append(btnSimularAceite);
        }

        const btnRemover = document.createElement('button');
        btnRemover.type = 'button';
        btnRemover.className = 'btn-friend-small btn-friend-remove';
        btnRemover.textContent = amigo.estado === 'pendente' ? 'Cancelar' : 'Remover';
        btnRemover.onclick = () => removerAmigoOuPedido(amigo.id);

        actions.append(btnRemover);
        row.append(meta, actions);
        return row;
      })
    );
  }
}

const inputBuscaJogador = document.getElementById('buscar-jogador-input');
if (inputBuscaJogador) {
  inputBuscaJogador.addEventListener('input', renderComunidadeEAmigos);
}

// =====================================================================
// ABA DE PERFIL DO UTILIZADOR (UPLOAD DE FOTO + XP + INSÍGNIAS)
// =====================================================================
const AVATAR_PADRAO = 'images/Logo_Neon.png';
let avatarBase64Atual = AVATAR_PADRAO;

function renderPerfil() {
  const usuario = getUsuario();
  const bibliotecaSalva = getBiblioteca();
  const biblioteca = bibliotecaSalva.map((jogoSalvo) =>
    jogosCatalogo.find((jogo) => jogo.id === jogoSalvo.id) || jogoSalvo
  );
  const amigosAceitos = getRelacoesAmigos().filter((r) => r.estado === 'aceito');

  // Cabeçalho do Perfil
  const nomeDisplay = document.getElementById('perfil-nome-display');
  const tituloDisplay = document.getElementById('perfil-titulo-display');
  const emailDisplay = document.getElementById('perfil-email-display');
  const bioDisplay = document.getElementById('perfil-bio-display');
  const paisDisplay = document.getElementById('perfil-pais-display');
  const generoDisplay = document.getElementById('perfil-genero-display');
  const discordDisplay = document.getElementById('perfil-discord-display');
  const avatarPreview = document.getElementById('perfil-avatar-preview');

  // Nível e XP dinâmicos baseados nos jogos e amigos
  const totalJogos = biblioteca.length;
  const totalAmigos = amigosAceitos.length;
  const xpTotal = 100 + totalJogos * 150 + totalAmigos * 80;
  const nivel = Math.floor(xpTotal / 400) + 1;
  const xpNoNivel = xpTotal % 400;

  document.getElementById('perfil-nivel-display').textContent = nivel;
  document.getElementById('perfil-xp-bar').style.width = `${(xpNoNivel / 400) * 100}%`;
  document.getElementById('perfil-xp-text').textContent = `${xpNoNivel} / 400 XP`;

  // Estatísticas e Insígnias
  document.getElementById('perfil-jogos-count').textContent = totalJogos;
  document.getElementById('perfil-amigos-count').textContent = totalAmigos;
  document.getElementById('amigos-online-badge').textContent = `${totalAmigos} amigo(s)`;

  const badgeColecionador = document.getElementById('badge-colecionador');
  const badgeSocial = document.getElementById('badge-social');
  const badgeVeterano = document.getElementById('badge-veterano');
  let insigniasDesbloqueadas = 1;

  if (totalJogos >= 1) {
    badgeColecionador.classList.add('unlocked');
    insigniasDesbloqueadas++;
  } else {
    badgeColecionador.classList.remove('unlocked');
  }

  if (totalAmigos >= 1) {
    badgeSocial.classList.add('unlocked');
    insigniasDesbloqueadas++;
  } else {
    badgeSocial.classList.remove('unlocked');
  }

  if (totalJogos >= 5) {
    badgeVeterano.classList.add('unlocked');
    insigniasDesbloqueadas++;
  } else {
    badgeVeterano.classList.remove('unlocked');
  }
  document.getElementById('perfil-badges-count').textContent = insigniasDesbloqueadas;

  // Formulário
  const inputNome = document.getElementById('perfil-input-nome');
  const inputTitulo = document.getElementById('perfil-input-titulo');
  const inputGenero = document.getElementById('perfil-input-genero');
  const inputDiscord = document.getElementById('perfil-input-discord');
  const inputBio = document.getElementById('perfil-input-bio');
  const btnLogout = document.getElementById('perfil-logout-btn');
  const linkLogin = document.getElementById('perfil-login-link');

  if (usuario) {
    nomeDisplay.textContent = usuario.nome;
    tituloDisplay.textContent = usuario.titulo || 'Explorador Iniciante';
    emailDisplay.textContent = usuario.email;
    bioDisplay.textContent = usuario.bio || 'Aventureiro explorando os mundos de Nebula Games.';
    paisDisplay.textContent = usuario.pais || 'Brasil';
    generoDisplay.textContent = usuario.generoFavorito || 'RPG';
    discordDisplay.textContent = usuario.discord || `@${usuario.nome.toLowerCase().replace(/\s+/g, '')}`;

    avatarBase64Atual = usuario.avatar || AVATAR_PADRAO;
    avatarPreview.src = avatarBase64Atual;

    inputNome.value = usuario.nome;
    inputTitulo.value = usuario.titulo || 'Explorador Iniciante';
    inputGenero.value = usuario.generoFavorito || 'RPG';
    inputDiscord.value = usuario.discord || '';
    inputBio.value = usuario.bio || '';

    btnLogout.classList.remove('hidden');
    linkLogin.classList.add('hidden');
  } else {
    nomeDisplay.textContent = 'Visitante Nebula';
    tituloDisplay.textContent = 'Visitante';
    emailDisplay.textContent = 'Inicie sessão para salvar suas alterações permanentemente';
    bioDisplay.textContent = 'Crie uma conta ou inicie sessão para personalizar seu perfil.';
    paisDisplay.textContent = '—';
    generoDisplay.textContent = 'RPG';
    discordDisplay.textContent = 'Não conectado';
    avatarPreview.src = avatarBase64Atual;

    inputNome.value = '';
    inputDiscord.value = '';
    inputBio.value = '';
    btnLogout.classList.add('hidden');
    linkLogin.classList.remove('hidden');
  }

  // Renderiza busca de jogadores e lista de amigos
  renderComunidadeEAmigos();

  // Vitrine de Jogos Recentes no Perfil
  const recentContainer = document.getElementById('perfil-recent-games');
  if (biblioteca.length === 0) {
    recentContainer.innerHTML = '<p class="sub-info-text" style="margin: 0;">Nenhum jogo na biblioteca ainda. Resgate um na Loja!</p>';
  } else {
    const ultimos = biblioteca.slice(-4).reverse();
    recentContainer.replaceChildren(
      ...ultimos.map((jogo) => {
        const item = document.createElement('div');
        item.className = 'perfil-recent-item';

        const img = document.createElement('img');
        img.src = jogo.imagem;
        img.alt = jogo.titulo;

        const info = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = jogo.titulo;
        const span = document.createElement('span');
        span.textContent = `${jogo.categoria} • Na Biblioteca`;

        info.append(strong, span);
        item.append(img, info);
        return item;
      })
    );
  }
}

// Leitura do arquivo de imagem selecionado pelo usuário
const inputArquivoAvatar = document.getElementById('perfil-input-file');
if (inputArquivoAvatar) {
  inputArquivoAvatar.addEventListener('change', (e) => {
    const arquivo = e.target.files[0];
    if (!arquivo) return;

    document.getElementById('perfil-file-name').textContent = arquivo.name;

    const leitor = new FileReader();
    leitor.onload = (evento) => {
      avatarBase64Atual = evento.target.result;
      document.getElementById('perfil-avatar-preview').src = avatarBase64Atual;
    };
    leitor.readAsDataURL(arquivo);
  });
}

// Remover foto e voltar para o ícone padrão
const btnRemoverAvatar = document.getElementById('perfil-remove-avatar');
if (btnRemoverAvatar) {
  btnRemoverAvatar.addEventListener('click', () => {
    avatarBase64Atual = AVATAR_PADRAO;
    document.getElementById('perfil-avatar-preview').src = AVATAR_PADRAO;
    document.getElementById('perfil-file-name').textContent = 'Nenhum arquivo selecionado';
    if (inputArquivoAvatar) inputArquivoAvatar.value = '';
  });
}

// Salvar dados do perfil
const formPerfilEdit = document.getElementById('form-perfil-edit');
if (formPerfilEdit) {
  formPerfilEdit.addEventListener('submit', (e) => {
    e.preventDefault();
    const usuario = getUsuario();
    const feedbackPerfil = document.getElementById('perfil-feedback');

    if (!usuario) {
      feedbackPerfil.style.color = '#ff5c5c';
      feedbackPerfil.textContent = 'Inicie sessão primeiro para salvar seu perfil!';
      return;
    }

    usuario.nome = document.getElementById('perfil-input-nome').value.trim() || usuario.nome;
    usuario.titulo = document.getElementById('perfil-input-titulo').value;
    usuario.generoFavorito = document.getElementById('perfil-input-genero').value;
    usuario.discord = document.getElementById('perfil-input-discord').value.trim();
    usuario.bio = document.getElementById('perfil-input-bio').value.trim();
    usuario.avatar = avatarBase64Atual;

    localStorage.setItem('nebula_usuario', JSON.stringify(usuario));
    atualizarEstadoUsuario();
    renderPerfil();

    feedbackPerfil.style.color = '#a4d007';
    feedbackPerfil.textContent = 'Perfil atualizado com sucesso!';
    setTimeout(() => { feedbackPerfil.textContent = ''; }, 3000);
  });
}

const perfilLogoutBtn = document.getElementById('perfil-logout-btn');
if (perfilLogoutBtn) {
  perfilLogoutBtn.addEventListener('click', () => {
    localStorage.removeItem('nebula_usuario');
    localStorage.removeItem('nebula_token');
    atualizarEstadoUsuario();
    renderPerfil();
  });
}

// =====================================================================
// INTEGRAÇÃO COM A API BACK-END (/api/games)
// =====================================================================
async function carregarJogosDoBanco() {
  try {
    const resposta = await fetch('/api/games');
    const dados = await resposta.json();

    if (dados.ok && Array.isArray(dados.games) && dados.games.length > 0) {
      dados.games.forEach((jogoBanco) => {
        const jogoExistente = jogosCatalogo.find(
          (j) => j.titulo.toLowerCase() === jogoBanco.title.toLowerCase()
        );

        if (jogoExistente) {
          jogoExistente.descricao = jogoBanco.description;
          jogoExistente.categoria = jogoBanco.genre;
          jogoExistente.imagem = jogoBanco.coverImage;
          jogoExistente.imagens[0] = jogoBanco.coverImage;
        } else {
          jogosCatalogo.unshift({
            id: jogoBanco.id + 100,
            titulo: jogoBanco.title,
            categoria: jogoBanco.genre,
            preco: 49.90,
            descricao: jogoBanco.description,
            imagem: jogoBanco.coverImage,
            imagens: [jogoBanco.coverImage],
          });
        }
      });
    }
  } catch (erro) {
    console.warn('API offline, usando catálogo local:', erro);
  }

  atualizarEstadoUsuario();
  renderFeaturedCarousel();
  renderVitrine();
}

// =====================================================================
// FORMULÁRIO DE CONTATO NA ABA SOBRE (/api/contato)
// =====================================================================
const formContato = document.getElementById('form-contato');
if (formContato) {
  formContato.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('contato-feedback');
    const nome = document.getElementById('contato-nome').value;
    const email = document.getElementById('contato-email').value;
    const mensagem = document.getElementById('contato-mensagem').value;

    try {
      const resp = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, mensagem }),
      });
      const dados = await resp.json();

      if (dados.ok) {
        feedback.style.color = '#5c7e10';
        feedback.textContent = dados.message;
        formContato.reset();
      } else {
        feedback.style.color = '#ff6b6b';
        feedback.textContent = dados.error || 'Erro ao enviar.';
      }
    } catch {
      feedback.style.color = '#ff6b6b';
      feedback.textContent = 'Erro de conexão com o servidor.';
    }
  });
}

// Inicialização
carregarJogosDoBanco();