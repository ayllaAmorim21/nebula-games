const feedback = document.getElementById('auth-feedback');

// --- Lógica da página login.html ---
const formLoginPage = document.getElementById('form-login-page');
if (formLoginPage) {
  formLoginPage.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formLoginPage).entries());

    feedback.style.color = '#66c0f4';
    feedback.textContent = 'A iniciar sessão...';

    try {
      const resposta = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: dados.email,
          password: dados.senha,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok || !resultado.ok) {
        feedback.style.color = '#ff5c5c';
        feedback.textContent = resultado.error || resultado.message || 'E-mail ou palavra-passe inválidos.';
        return;
      }

      // Guarda o token JWT e os dados do utilizador no formato que o script.js espera
      if (resultado.token) {
        localStorage.setItem('nebula_token', resultado.token);
      }

      const usuarioSalvo = {
        id: resultado.user?.id,
        nome: resultado.user?.name || dados.email.split('@')[0],
        email: resultado.user?.email || dados.email,
      };
      localStorage.setItem('nebula_usuario', JSON.stringify(usuarioSalvo));

      feedback.style.color = '#a4d007';
      feedback.textContent = 'Sessão iniciada! A redirecionar para a loja...';

      setTimeout(() => {
        window.location.href = 'index.html#loja';
      }, 800);
    } catch (erro) {
      console.error('Erro no login:', erro);
      feedback.style.color = '#ff5c5c';
      feedback.textContent = 'Erro de ligação ao servidor.';
    }
  });
}

// --- Lógica da página cadastro.html ---
const formCadastroPage = document.getElementById('form-cadastro-page');
if (formCadastroPage) {
  formCadastroPage.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formCadastroPage).entries());

    if (dados.email !== dados.emailConfirm) {
      feedback.style.color = '#ff5c5c';
      feedback.textContent = 'Os endereços de e-mail não coincidem!';
      return;
    }

    feedback.style.color = '#66c0f4';
    feedback.textContent = 'A criar conta...';

    try {
      const resposta = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: dados.nome,
          email: dados.email,
          password: dados.senha,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok || !resultado.ok) {
        feedback.style.color = '#ff5c5c';
        feedback.textContent = resultado.error || resultado.message || 'Não foi possível criar a conta.';
        return;
      }

      if (resultado.token) {
        localStorage.setItem('nebula_token', resultado.token);
      }

      const novoUsuario = {
        id: resultado.user?.id,
        nome: resultado.user?.name || dados.nome,
        email: resultado.user?.email || dados.email,
        pais: dados.pais,
      };
      localStorage.setItem('nebula_usuario', JSON.stringify(novoUsuario));

      feedback.style.color = '#a4d007';
      feedback.textContent = `Conta criada com sucesso, ${novoUsuario.nome}! A entrar na loja...`;

      setTimeout(() => {
        window.location.href = 'index.html#loja';
      }, 900);
    } catch (erro) {
      console.error('Erro no cadastro:', erro);
      feedback.style.color = '#ff5c5c';
      feedback.textContent = 'Erro de ligação ao servidor.';
    }
  });
}