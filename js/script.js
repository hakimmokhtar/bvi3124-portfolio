// Run code after DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initThemeToggle();
  initGreetingAndTyping();
  initReadMore();
  initSkillTabsAndBars();
  initProjectFilterAndModal();
  initContactFormValidation();
  initCopyEmail();
  updateCopyrightYear();
});

/* -----------------------------------------
   1. Responsive Hamburger Menu
   ----------------------------------------- */
function initHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mainNav = document.getElementById('mainNav');

  if (!hamburgerBtn || !mainNav) return;

  hamburgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
}

/* -----------------------------------------
   2. Dark / Light Mode Toggle (Saved in localStorage)
   ----------------------------------------- */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggle');
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem('portfolioTheme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = 'Light Mode';
  }

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');

    themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('portfolioTheme', isDark ? 'dark' : 'light');
  });
}

/* -----------------------------------------
   3. Time-Based Greeting & Tagline Typing Effect
   ----------------------------------------- */
function initGreetingAndTyping() {
  const greetingEl = document.getElementById('greetingText');
  if (greetingEl) {
    const hour = new Date().getHours();
    if (hour < 12) {
      greetingEl.textContent = 'Good morning! Welcome to my portfolio.';
    } else if (hour < 18) {
      greetingEl.textContent = 'Good afternoon! Welcome to my portfolio.';
    } else {
      greetingEl.textContent = 'Good evening! Welcome to my portfolio.';
    }
  }

  const typingEl = document.getElementById('typingText');
  if (!typingEl) return;

  const taglines = [
    'Aspiring Industrial Automation & Electronics Technologist',
    'IoT Prototypes & Web Application Builder',
    'B.Tech Electronic Automation Industry Student @ UMPSA'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = taglines[phraseIndex];

    if (isDeleting) {
      typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % taglines.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  }

  typeLoop();
}

/* -----------------------------------------
   4. "Read More" Show/Hide Toggle (About Page)
   ----------------------------------------- */
function initReadMore() {
  const readMoreBtn = document.getElementById('readMoreBtn');
  const moreBio = document.getElementById('moreBio');

  if (!readMoreBtn || !moreBio) return;

  readMoreBtn.addEventListener('click', () => {
    const isShown = moreBio.classList.toggle('show');
    readMoreBtn.textContent = isShown ? 'Read Less' : 'Read More';
  });
}

/* -----------------------------------------
   5. Skill Tabs & Animated Progress Bars
   ----------------------------------------- */
function initSkillTabsAndBars() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const progressFills = document.querySelectorAll('.progress-fill');

  // Animate progress bars smoothly
  progressFills.forEach((bar) => {
    const targetWidth = bar.getAttribute('data-width');
    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 150);
  });

  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      tabButtons.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((panel) => panel.classList.remove('active'));

      btn.classList.add('active');
      const activePanel = document.getElementById(targetId);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
}

/* -----------------------------------------
   6. Project Category Filter & Details Modal
   ----------------------------------------- */
function initProjectFilterAndModal() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal logic
  const modal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const openModalButtons = document.querySelectorAll('.open-modal-btn');

  if (!modal || openModalButtons.length === 0) return;

  openModalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('modalTitle').textContent = btn.getAttribute('data-title');
      document.getElementById('modalProblem').textContent = btn.getAttribute('data-problem');
      document.getElementById('modalRole').textContent = btn.getAttribute('data-role');
      document.getElementById('modalTools').textContent = btn.getAttribute('data-tools');
      document.getElementById('modalOutcome').textContent = btn.getAttribute('data-outcome');

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}


/* -----------------------------------------
   7. Contact Form Validation + Email & WhatsApp
   ----------------------------------------- */
function initContactFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const targetEmail = 'hakimmokhtar1998@gmail.com';
  const targetWhatsApp = '60136343231';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');
    const successMsg = document.getElementById('formSuccess');
    const waFallback = document.getElementById('whatsappFallback');
    const waManualLink = document.getElementById('waManualLink');

    nameError.textContent = '';
    emailError.textContent = '';
    subjectError.textContent = '';
    messageError.textContent = '';
    successMsg.textContent = '';
    if (waFallback) waFallback.classList.remove('show');

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 2) {
      nameError.textContent = 'Please enter your full name (at least 2 characters).';
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    if (subject.length < 3) {
      subjectError.textContent = 'Please enter a subject (at least 3 characters).';
      isValid = false;
    }

    if (message.length < 10) {
      messageError.textContent = 'Please enter a message with at least 10 characters.';
      isValid = false;
    }

    if (!isValid) return;

    const waText =
      `Hello Hakim, I sent an inquiry from your portfolio:\n\n` +
      `Name: ${fullName}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    const waUrl = `https://wa.me/${targetWhatsApp}?text=${encodeURIComponent(waText)}`;

    if (waManualLink) {
      waManualLink.href = waUrl;
    }

    successMsg.textContent = 'Sending your message via email and opening WhatsApp...';

    fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: fullName,
        email: email,
        subject: subject,
        message: message,
        _subject: `Portfolio Inquiry: ${subject}`
      })
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success === 'true' || data.success === true) {
          successMsg.textContent = 'Email sent! Opening WhatsApp with your message...';
        } else {
          successMsg.textContent = 'Please verify your email activation link from FormSubmit once. Opening WhatsApp...';
        }
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (waFallback) waFallback.classList.add('show');
        form.reset();
      })
      .catch(() => {
        successMsg.textContent = 'Could not send email automatically. Opening WhatsApp directly...';
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (waFallback) waFallback.classList.add('show');
      });
  });
}

/* -----------------------------------------
   8. Automatic Copyright Year
   ----------------------------------------- */
function updateCopyrightYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// Tambah pemanggilan ini dalam DOMContentLoaded:
// initCopyEmail();

function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailLink = document.getElementById('emailLink');
  const statusEl = document.getElementById('copyStatus');

  if (!copyBtn || !emailLink || !statusEl) return;

  copyBtn.addEventListener('click', () => {
    const emailText = emailLink.textContent.trim();
    navigator.clipboard.writeText(emailText).then(() => {
      statusEl.textContent = 'Email copied to clipboard!';
    }).catch(() => {
      statusEl.textContent = 'Please copy: ' + emailText;
    });
  });
}