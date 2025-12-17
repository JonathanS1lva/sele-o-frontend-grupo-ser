/* =====================================================
   MAIN.JS
   Scripts principais do projeto
   Projeto: Seleção Frontend - Grupo Ser Educacional
   Autor: Jonathan Araújo
===================================================== */

/* ===============================
   SCROLL SUAVE PARA LINKS DO MENU
=============================== */

// Seleciona todos os links do menu de navegação
const menuLinks = document.querySelectorAll('nav a');

// Adiciona o comportamento de scroll suave ao clicar nos links
menuLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();

        const sectionId = link.getAttribute('href');
        const section = document.querySelector(sectionId);

        section.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* =====================================
   DESTAQUE DO LINK ATIVO NO MENU
===================================== */

// Seleciona todas as seções da página
const sections = document.querySelectorAll('section');

// Monitora o scroll da página para identificar a seção ativa
window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    // Atualiza o estado visual dos links do menu
    menuLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

/* =====================================
   FORMULÁRIO DE CONTATO
===================================== */

// Seleciona o formulário de contato
const form = document.querySelector('form');

// Intercepta o envio do formulário
form.addEventListener('submit', event => {
    event.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    // Validação básica dos campos obrigatórios
    if (!name || !email || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    // Simulação de envio do formulário
    alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');

    // Limpa os campos após o envio
    form.reset();
});
