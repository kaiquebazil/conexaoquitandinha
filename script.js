const services = [
  ["CF", "Culto da Família", "Encontro de adoração, Palavra e comunhão para todas as gerações."],
  ["CO", "Culto de Oração", "Tempo de intercessão, clamor e cuidado espiritual pela comunidade."],
  ["EB", "Estudo Bíblico", "Ensino claro das Escrituras para fortalecer a fé no dia a dia."],
  ["ED", "Escola Bíblica", "Formação cristã com classes para crianças, jovens e adultos."],
  ["MI", "Ministério Infantil", "Acolhimento, ensino e atividades cristãs para as crianças."],
  ["JV", "Ministério de Jovens", "Comunhão, discipulado e encontros preparados para a juventude."],
  ["MM", "Ministério de Mulheres", "Cuidado, oração e crescimento espiritual entre mulheres."],
  ["MH", "Ministério de Homens", "Encontros de fé, responsabilidade, família e serviço."],
  ["LA", "Louvor e Adoração", "Música, reverência e expressão de gratidão a Deus."],
  ["EV", "Evangelismo", "Ações para anunciar esperança e aproximar pessoas de Cristo."],
  ["MS", "Missões", "Compromisso com o envio, a intercessão e o cuidado além dos muros."],
  ["AP", "Aconselhamento Pastoral", "Escuta, orientação bíblica e acompanhamento com respeito."],
  ["PO", "Pedidos de Oração", "Recebemos motivos de oração e intercedemos com amor."],
  ["VP", "Visitas Pastorais", "Presença, cuidado e palavra de fé para famílias e pessoas enfermas."],
  ["CS", "Ceia do Senhor", "Celebração de comunhão, memória e gratidão pela obra de Cristo."],
  ["BT", "Batismo", "Acompanhamento para quem deseja confessar publicamente sua fé."],
  ["DO", "Doações", "Contribuições que sustentam cultos, projetos sociais e missões."],
  ["ET", "Eventos", "Conferências, encontros especiais, celebrações e ações comunitárias."],
  ["AC", "Acolhimento", "Uma equipe pronta para receber visitantes com carinho e atenção."]
];

const projects = [
  ["EN", "Curso gratuito de Inglês", "Aulas para ampliar comunicação, confiança e novas oportunidades.", "Aprendizado, autoestima e preparação para o futuro."],
  ["PG", "Curso gratuito de Programação", "Introdução à lógica, criação de projetos e pensamento organizado.", "Raciocínio, disciplina e novas possibilidades profissionais."],
  ["IF", "Curso de Informática", "Aulas práticas para uso seguro e responsável de recursos do cotidiano.", "Autonomia, organização e acesso a oportunidades."],
  ["MS", "Curso de Instrumentos Musicais", "Arte, louvor, disciplina e expressão por meio da música.", "Criatividade, sensibilidade e participação comunitária."],
  ["JJ", "Curso de Jiu-Jitsu", "Esporte, respeito, autocontrole e fortalecimento pessoal.", "Disciplina, saúde e pertencimento."],
  ["RE", "Reforço Escolar", "Acompanhamento para crianças e adolescentes em fase escolar.", "Confiança, melhoria de desempenho e rotina de estudo."],
  ["CR", "Apoio a Crianças", "Acolhimento, atividades educativas e cuidado em ambiente seguro.", "Proteção, afeto e desenvolvimento saudável."],
  ["FM", "Apoio a Famílias", "Escuta, orientação, oração e apoio em momentos de necessidade.", "Fortalecimento familiar, esperança e cuidado próximo."],
  ["PC", "Inclusão de Pessoas com Deficiência", "Ações para ampliar participação, respeito e acessibilidade.", "Dignidade, pertencimento e oportunidades."],
  ["AU", "Apoio a Pessoas Autistas", "Acolhimento respeitoso, atividades adaptadas e apoio às famílias.", "Inclusão, cuidado e fortalecimento familiar."],
  ["OR", "Sala de Oração", "Espaço dedicado à intercessão, escuta e encontro com Deus.", "Paz, consolo e apoio espiritual."],
  ["AL", "Distribuição de Alimentos", "Ação solidária para auxiliar famílias em situação de vulnerabilidade.", "Alívio imediato, cuidado e dignidade."],
  ["AS", "Ações Solidárias", "Mobilizações para responder às necessidades reais da comunidade.", "União, generosidade e transformação local."],
  ["EV", "Evangelismo", "Iniciativas para compartilhar a mensagem de Cristo com amor.", "Esperança, fé e aproximação de novas famílias."],
  ["CP", "Capacitação Profissional", "Preparação para trabalho, postura, responsabilidade e crescimento.", "Empregabilidade, autonomia e desenvolvimento pessoal."]
];

const galleryImages = [
  ["assets/images/464776663_18334359943183827_8819452273901448108_n.jpg", "Comunidade reunida", "comunidade"],
  ["assets/images/464980237_18334460704183827_3869988187836764225_n.jpg", "Acolhimento", "comunidade"],
  ["assets/images/464988181_18334359916183827_4281156923909751903_n.jpg", "Música e inspiração", "eventos"],
  ["assets/images/465094740_18334460698183827_9222453318694566684_n.jpg", "Encontro comunitário", "eventos"],
  ["assets/images/465119291_18334460731183827_4885374066967592321_n.jpg", "Celebração", "eventos"],
  ["assets/images/470178411_18340364347183827_1840224361276461888_n.jpg", "Momento de reflexão", "educacao"],
  ["assets/images/470185303_18340364479183827_357102084085668200_n.jpg", "Participação social", "comunidade"],
  ["assets/images/470187115_18340368157183827_4746513760301950392_n.jpg", "Apresentação", "eventos"],
  ["assets/images/470204042_18340364563183827_4860056796832320720_n.jpg", "Vivência coletiva", "educacao"],
  ["assets/images/484038809_1063219359178418_8290889392483191683_n.jpg", "Expressão artística", "eventos"],
  ["assets/images/484270554_1063218955845125_933296458718618963_n.jpg", "Ação de cuidado", "comunidade"],
  ["assets/images/484451109_1063219352511752_6733444954874901400_n.jpg", "Orientação", "educacao"],
  ["assets/images/484456390_1063218965845124_6034987024098121515_n.jpg", "Participação", "eventos"],
  ["assets/images/484797114_1063218939178460_8577809766626190769_n.jpg", "Apoio humano", "comunidade"],
  ["assets/images/logo.jpg", "Símbolo comunitário", "educacao"]
];

const testimonials = [
  ["Cheguei procurando uma palavra de esperança e encontrei uma família que ora, acolhe e caminha junto.", "Visitante acolhido"],
  ["Os estudos bíblicos me ajudaram a compreender melhor a Palavra e a viver minha fé com mais firmeza.", "Membro da igreja"],
  ["Os projetos sociais mostram o amor de Cristo em prática, cuidando de crianças, famílias e pessoas que precisam de apoio.", "Participante de projeto social"]
];

const faqs = [
  ["Preciso ser membro para visitar um culto?", "Não. Todos são bem-vindos para participar dos cultos, estudos, reuniões de oração e eventos da igreja."],
  ["Quais são os horários dos cultos?", "Temos culto da família aos domingos, estudo bíblico durante a semana e encontros de oração. Confirme os horários atualizados pelo WhatsApp."],
  ["Como enviar um pedido de oração?", "Você pode entrar em contato pelo WhatsApp, falar com a equipe de acolhimento ou procurar a sala de oração."],
  ["Como participar dos projetos sociais?", "Entre em contato pelo WhatsApp e informe qual curso, ação solidária ou iniciativa deseja acompanhar."],
  ["Como posso contribuir com doações?", "As contribuições ajudam cultos, missões, evangelismo e projetos sociais. Fale conosco para receber as orientações oficiais."]
];

const serviceRoot = document.querySelector("[data-services]");
const projectRoot = document.querySelector("[data-projects]");
const galleryRoot = document.querySelector("[data-gallery]");
const accordionRoot = document.querySelector("[data-accordion]");
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const backTop = document.querySelector("[data-back-top]");
const testimonialRoot = document.querySelector("[data-testimonial]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = lightbox.querySelector("img");
let testimonialIndex = 0;

function renderServices() {
  serviceRoot.innerHTML = services.map(([icon, title, text]) => `
    <article class="service-card reveal">
      <span class="service-icon" aria-hidden="true">${icon}</span>
      <h3>${title}</h3>
      <p>${text}</p>
      <a class="card-link" href="#orcamento">Saiba mais</a>
    </article>
  `).join("");
}

function renderProjects() {
  projectRoot.innerHTML = projects.map(([icon, title, text, benefit]) => `
    <article class="project-card reveal">
      <span class="project-icon" aria-hidden="true">${icon}</span>
      <h3>${title}</h3>
      <p>${text}</p>
      <p><strong>Benefícios:</strong> ${benefit}</p>
      <a class="card-link" href="#contato">Participar</a>
    </article>
  `).join("");
}

function renderGallery() {
  galleryRoot.innerHTML = galleryImages.map(([src, alt, category]) => `
    <button class="gallery-item reveal" type="button" data-category="${category}" data-src="${src}" aria-label="Abrir imagem: ${alt}">
      <img src="${src}" alt="${alt}" loading="lazy">
      <span>${alt}</span>
    </button>
  `).join("");
}

function renderFaq() {
  accordionRoot.innerHTML = faqs.map(([question, answer], index) => `
    <article class="accordion-item reveal">
      <button class="accordion-trigger" type="button" aria-expanded="${index === 0}" aria-controls="faq-${index}">
        ${question}<span aria-hidden="true">${index === 0 ? "−" : "+"}</span>
      </button>
      <div class="accordion-panel" id="faq-${index}">
        <div><p>${answer}</p></div>
      </div>
    </article>
  `).join("");
  accordionRoot.querySelector(".accordion-item").classList.add("open");
}

function renderTestimonial() {
  const [quote, author] = testimonials[testimonialIndex];
  testimonialRoot.innerHTML = `<blockquote>“${quote}”</blockquote><cite>${author}</cite>`;
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      const duration = 1500;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(target * progress).toLocaleString("pt-BR") + "+";
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach((counter) => observer.observe(counter));
}

function setupEvents() {
  menuToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("kb-theme", document.body.classList.contains("light") ? "light" : "dark");
  });

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".filter.active").classList.remove("active");
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".gallery-item").forEach((item) => {
        item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter);
      });
    });
  });

  galleryRoot.addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");
    if (!item) return;
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  });

  document.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  accordionRoot.addEventListener("click", (event) => {
    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger) return;
    const item = trigger.closest(".accordion-item");
    const open = item.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
    trigger.querySelector("span").textContent = open ? "−" : "+";
  });

  document.querySelector("[data-prev]").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial();
  });

  document.querySelector("[data-next]").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial();
  });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    backTop.classList.toggle("visible", window.scrollY > 520);
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      el.style.transform = `translateY(${Math.min(window.scrollY * 0.035, 22)}px)`;
    });
  }, { passive: true });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImg.src = "";
}

function init() {
  if (localStorage.getItem("kb-theme") === "light") {
    document.body.classList.add("light");
  }
  renderServices();
  renderProjects();
  renderGallery();
  renderFaq();
  renderTestimonial();
  setupReveal();
  setupCounters();
  setupEvents();
}

init();
