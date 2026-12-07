const feedback = document.getElementById('auth-feedback');

// --- Lógica da página login.html ---
const formLoginPage = document.getElementById('form-login-page');
if (formLoginPage) {
  formLoginPage.addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formLoginPage).entries());

    // Verifica se já existe conta salva ou extrai o nome do e-mail
    const contaSalva = JSON.parse(localStorage.getItem('nebula_conta_registrada'));
    const nome = contaSalva && contaSalva.email === dados.email
      ? contaSalva.nome
      : dados.email.split('@')[0];

    localStorage.setItem('nebula_usuario', JSON.stringify({ nome, email: dados.email }));
    feedback.style.color = '#a4d007';
    feedback.textContent = 'Sessão iniciada! Redirecionando para a loja...';

    setTimeout(() => {
      window.location.href = 'index.html#loja';
    }, 800);
  });
}

// --- Lógica da página cadastro.html ---
const formCadastroPage = document.getElementById('form-cadastro-page');
if (formCadastroPage) {
  formCadastroPage.addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(formCadastroPage).entries());

    if (dados.email !== dados.emailConfirm) {
      feedback.style.color = '#ff5c5c';
      feedback.textContent = 'Os endereços de e-mail não coincidem!';
      return;
    }

    const novoUsuario = { nome: dados.nome, email: dados.email, pais: dados.pais };
    localStorage.setItem('nebula_conta_registrada', JSON.stringify(novoUsuario));
    localStorage.setItem('nebula_usuario', JSON.stringify(novoUsuario));

    feedback.style.color = '#a4d007';
    feedback.textContent = `Conta criada com sucesso, ${dados.nome}! Entrando na loja...`;

    setTimeout(() => {
      window.location.href = 'index.html#loja';
    }, 900);
  });
}