const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const header = document.getElementById('header');
const faqButtons = document.querySelectorAll('.faq-item');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isActive = mainNav.classList.toggle('active');
    menuToggle.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isActive));
  });
}

const backToTop = document.getElementById('backToTop');

const updateHeaderAndBackToTop = () => {
  const offset = window.pageYOffset;

  if (header) {
    if (offset > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  if (backToTop) {
    if (offset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
};

window.addEventListener('scroll', updateHeaderAndBackToTop);
updateHeaderAndBackToTop();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.dataset.target;
    const answer = document.getElementById(targetId);
    const isOpen = button.classList.contains('active');

    faqButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('.faq-answer').forEach((item) => {
      item.classList.remove('show');
    });

    if (!isOpen && answer) {
      button.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
      answer.classList.add('show');
    }
  });
});

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();
    const assunto = form.assunto.value.trim();
    const area = form.area.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !telefone || !assunto || !area || !mensagem) {
      if (formMessage) {
        formMessage.textContent = 'Por favor, preencha todos os campos obrigatórios.';
        formMessage.className = 'form-message error';
      }
      return;
    }

    if (formMessage) {
      formMessage.textContent = 'Sua solicitação foi enviada com sucesso. Em breve entraremos em contato.';
      formMessage.className = 'form-message success';
    }
    form.reset();
  });
}
