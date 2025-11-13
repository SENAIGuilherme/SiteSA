// THEME TOGGLE FUNCTIONALITY
const themeToggle = document.getElementById("themeToggle");
const themeToggleOffcanvas = document.getElementById("themeToggleOffcanvas");
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem("theme") || "dark";

// Function to update theme icons
function updateThemeIcons() {
  if (document.body.classList.contains("light-theme")) {
    if (themeToggle) themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    if (themeToggleOffcanvas) themeToggleOffcanvas.innerHTML = '<i class="bi bi-sun-fill"></i> Tema Escuro';
  } else {
    if (themeToggle) themeToggle.innerHTML = '<i class="bi bi-moon-stars"></i>';
    if (themeToggleOffcanvas) themeToggleOffcanvas.innerHTML = '<i class="bi bi-moon-stars"></i> Tema Claro';
  }
}

// Apply saved theme on page load
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  updateThemeIcons();
} else {
  document.body.classList.remove("light-theme");
  updateThemeIcons();
}

// Theme toggle with a short animated transition
const THEME_TRANSITION_CLASS = "theme-transition";
const THEME_ANIM_DURATION = 600; // ms (should match CSS)

function applyThemeToggleWithAnimation() {
  // Add transition class to root to enable CSS transitions
  document.documentElement.classList.add(THEME_TRANSITION_CLASS);

  // Actually toggle the theme class
  document.body.classList.toggle("light-theme");

  // Persist preference
  if (document.body.classList.contains("light-theme")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }

  // Update icons/text immediately so they reflect the target theme
  updateThemeIcons();

  // After replacing icon markup, add spin class to the newly-rendered icons
  const newToggleIcon = themeToggle && themeToggle.querySelector("i");
  const newOffcanvasIcon = themeToggleOffcanvas && themeToggleOffcanvas.querySelector("i");
  if (newToggleIcon) newToggleIcon.classList.add("theme-icon-spin");
  if (newOffcanvasIcon) newOffcanvasIcon.classList.add("theme-icon-spin");

  // Remove animation classes after duration
  setTimeout(() => {
    document.documentElement.classList.remove(THEME_TRANSITION_CLASS);
    if (newToggleIcon) newToggleIcon.classList.remove("theme-icon-spin");
    if (newOffcanvasIcon) newOffcanvasIcon.classList.remove("theme-icon-spin");
  }, THEME_ANIM_DURATION + 50);
}

// Toggle theme on button click (navbar)
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    applyThemeToggleWithAnimation();
  });
}

// Toggle theme on button click (offcanvas)
if (themeToggleOffcanvas) {
  themeToggleOffcanvas.addEventListener("click", function () {
    applyThemeToggleWithAnimation();
  });
}

// SCROLL TO TOP FUNCTIONALITY
const scrollToTopButton = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopButton.classList.add("show");
  } else {
    scrollToTopButton.classList.remove("show");
  }
});

scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// SMOOTH SCROLLING FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// WHATSAPP FORM SUBMISSION
const whatsappForm = document.getElementById("whatsappForm");
if (whatsappForm) {
  whatsappForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("modalName").value;
    const email = document.getElementById("modalEmail").value;
    const phone = document.getElementById("modalPhone").value;
    const subject = document.getElementById("modalSubject").value;
    const message = document.getElementById("modalMessage").value;

    // Número do WhatsApp (substitua pelo seu)
    const whatsappNumber = "5531996017094"; // Número com código do país e área

    // Montar mensagem formatada
    const whatsappMessage = `*Novo Contato - Tiago Editor*%0A%0A*Nome:* ${encodeURIComponent(name)}%0A*E-mail:* ${encodeURIComponent(email)}%0A*Telefone:* ${encodeURIComponent(phone)}%0A*Serviço:* ${encodeURIComponent(subject)}%0A*Mensagem:* ${encodeURIComponent(message)}`;

    // URL do WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    // Abrir WhatsApp em nova aba
    window.open(whatsappUrl, "_blank");

    // Fechar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById("contactModal"));
    modal.hide();

    // Limpar formulário
    this.reset();

    // Mostrar notificação de sucesso
    const successMsg = document.createElement("div");
    successMsg.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #0066ff 0%, #00a8ff 100%);
      color: white;
      padding: 1.5rem 2rem;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0, 102, 255, 0.3);
      z-index: 9999;
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      animation: slideIn 0.3s ease;
    `;
    successMsg.innerHTML = '<i class="bi bi-check-circle"></i> Redirecionando para WhatsApp...';
    document.body.appendChild(successMsg);

    setTimeout(() => {
      successMsg.remove();
    }, 3000);
  });
}

// FORM SUBMISSION HANDLING (OLD)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Mostrar mensagem de sucesso
    alert(
      `Obrigado ${name}!\n\nSua mensagem foi recebida.\nEntraremos em contato em breve em ${email}`
    );

    // Limpar formulário
    this.reset();
  });
}

// NAVBAR CLOSE WHEN LINK IS CLICKED
document.querySelectorAll(".navbar-nav a").forEach((link) => {
  link.addEventListener("click", function () {
    const navbarToggle = document.querySelector(".navbar-toggler");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    if (navbarCollapse.classList.contains("show")) {
      navbarToggle.click();
    }
  });
});

// ANIMATION ON SCROLL
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(".skill-card, .contact-card, .tool-card")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

// CHART.JS INITIALIZATION
document.addEventListener("DOMContentLoaded", function() {
  // Skills Chart - Proficiência em Software
  const skillsCtx = document.getElementById("skillsChart");
  if (skillsCtx) {
    new Chart(skillsCtx, {
      type: "radar",
      data: {
        labels: ["After Effects", "Vegas Pro", "Premiere Pro", "CapCut Pro", "Efeitos Visuais", "Edição"],
        datasets: [
          {
            label: "Proficiência (%)",
            data: [95, 92, 75, 88, 90, 94],
            borderColor: "#00a8ff",
            backgroundColor: "rgba(0, 168, 255, 0.15)",
            borderWidth: 2,
            fill: true,
            pointBackgroundColor: "#0066ff",
            pointBorderColor: "#00a8ff",
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            labels: {
              color: "#b0b0b0",
              font: {
                family: "'Roboto', sans-serif",
                size: 12,
              },
            },
          },
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              color: "#b0b0b0",
              font: {
                family: "'Roboto', sans-serif",
              },
            },
            grid: {
              color: "rgba(0, 102, 255, 0.1)",
            },
          },
        },
      },
    });
  }

  // Specialization Chart - Áreas de Especialização
  const specCtx = document.getElementById("specializationChart");
  if (specCtx) {
    new Chart(specCtx, {
      type: "doughnut",
      data: {
        labels: ["Gameplays", "Cinematografia", "Redes Sociais", "Efeitos VFX", "Áudio & Som"],
        datasets: [
          {
            data: [30, 25, 20, 15, 10],
            backgroundColor: [
              "#0066ff",
              "#00a8ff",
              "#0084d4",
              "#005fbf",
              "#0052a3",
            ],
            borderColor: "#0f0f1e",
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#b0b0b0",
              font: {
                family: "'Roboto', sans-serif",
                size: 12,
              },
              padding: 15,
            },
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.label + ": " + context.parsed + "%";
              },
            },
            bodyFont: {
              family: "'Roboto', sans-serif",
            },
          },
        },
      },
    });
  }
});
