   // ----------------------------- PORTFOLIO DATA (Projetos estruturados com imagens e descrições)
    const portfolioData = {
        email: "larissa_rocha@outlook.com",
        projects: [
            {
                title: "Formulário Simples & Moderno",
                description: "Formulário responsivo com validação interativa e design limpo, foco em experiência do usuário.",
                tags: ["HTML5", "CSS3", "JavaScript"],
                image: "./imgs/formulario-simples.png",
                link: "https://larissarocha705.github.io/registration-form/"
            },
            {
                title: "Landing Page Eletric",
                description: "Landing page moderna para negócios, animações suaves e seções atrativas para conversão.",
                tags: ["Responsivo", "CSS Grid", "Flexbox"],
                image: "./imgs/landing-page.png",
                link: "https://larissarocha705.github.io/landingPage_eletric/"
            },
            {
                title: "Página de Login",
                description: "Interface de autenticação estilosa, com transições e design centrado na usabilidade.",
                tags: ["UI/UX", "Forms", "CSS"],
                image: "./imgs/pagina-de-login.png",
                link: "https://larissarocha705.github.io/pagina-de-login/"
            },
            {
                title: "Planner Organizador",
                description: "Planner digital responsivo para tarefas diárias, com foco em produtividade e organização.",
                tags: ["JavaScript", "LocalStorage", "CSS"],
                image: "./imgs/planner.png",
                link: "https://larissarocha705.github.io/Planner-/"
            },
            {
                title: "Jogo de Adivinhação",
                description: "Jogo interativo onde o usuário tenta adivinhar o número secreto, divertido e dinâmico.",
                tags: ["Lógica", "Laços", "Condicionais"],
                image: "./imgs/jogo-adivinhacao.png",
                link: "https://larissarocha705.github.io/jogo-de-adivinhacao/"
            },
            {
                title: "To-Do List Interativa",
                description: "Gerenciador de tarefas com prioridades, localStorage e design clean e sofisticado.",
                tags: ["CRUD", "JavaScript", "Storage"],
                image: "./imgs/todolist.png",
                link: "https://larissarocha705.github.io/to-do-list/"
            }
        ]
    };

    document.addEventListener('DOMContentLoaded', function() {
        const projectsGrid = document.getElementById('projectsGrid');
        const emailSpan = document.getElementById('emailText');
        if(emailSpan) emailSpan.textContent = portfolioData.email;
        
        // Renderizar cards de projetos
        function renderProjects() {
            projectsGrid.innerHTML = '';
            portfolioData.projects.forEach(proj => {
                const card = document.createElement('div');
                card.className = 'project-card';
                const tagsHtml = proj.tags.map(t => `<span class="tag">${t}</span>`).join('');
                const imagePath = proj.image || 'https://placehold.co/600x400/eef2ff/5b5df0?text=Imagem+Preview';
                card.innerHTML = `
                    <div class="project-image">
                        <img src="${imagePath}" alt="${proj.title}" loading="lazy" onerror="this.src='https://placehold.co/600x400/ede9fe/5b5df0?text=Projeto'">
                    </div>
                    <div class="project-content">
                        <h3>${proj.title}</h3>
                        <p>${proj.description}</p>
                        <div class="project-tags">${tagsHtml}</div>
                        <a href="${proj.link}" class="btn" style="margin-top:auto;padding:8px 18px;font-size:0.8rem;background:#f0f2fe;color:#5b5df0;box-shadow:none;" target="_blank"><i class="fas fa-external-link-alt"></i> Ver projeto</a>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });
        }
        renderProjects();
        
        // Menu mobile
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        if(mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileBtn.innerHTML = navLinks.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    if(mobileBtn) mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });
        }
        
        // Formulário elegante com mensagem personalizada
        const contactForm = document.getElementById('contactForm');
        if(contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const subject = document.getElementById('subject').value.trim();
                const message = document.getElementById('message').value.trim();
                if(!name || !email || !subject || !message) {
                    alert("Por favor, preencha todos os campos ✨");
                    return;
                }
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const original = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Mensagem enviada!';
                    submitBtn.style.background = "linear-gradient(105deg, #10b981, #34d399)";
                    alert(`Obrigada, ${name}! Sua mensagem "${subject}" foi recebida. Responderei em breve no email ${email}. ✨`);
                    contactForm.reset();
                    setTimeout(() => {
                        submitBtn.innerHTML = original;
                        submitBtn.disabled = false;
                        submitBtn.style.background = "";
                    }, 2500);
                }, 1300);
            });
        }
        
        // Suavizar scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if(href === "#") return;
                const target = document.querySelector(href);
                if(target) {
                    e.preventDefault();
                    window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
                }
            });
        });
        
        // Efeito de digitação minimalista
        const heroTitle = document.querySelector('.hero h1');
        if(heroTitle && heroTitle.innerText) {
            const originalTitle = heroTitle.innerText;
            heroTitle.innerText = '';
            let idx = 0;
            function typeEffect() {
                if(idx < originalTitle.length) {
                    heroTitle.innerText += originalTitle.charAt(idx);
                    idx++;
                    setTimeout(typeEffect, 85);
                }
            }
            setTimeout(typeEffect, 300);
        }
    });