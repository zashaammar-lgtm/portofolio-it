lucide.createIcons();

/* ===========================
   1. Theme Toggle
   =========================== */
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

if (localStorage.getItem('theme') === 'light') {
  htmlEl.classList.remove('dark');
} else {
  htmlEl.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  htmlEl.classList.toggle('dark');
  localStorage.setItem('theme', htmlEl.classList.contains('dark') ? 'dark' : 'light');
});

/* ===========================
   2. Mobile Menu
   =========================== */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

/* ===========================
   3. Typing Effect
   =========================== */
const roles = [
  'Frontend Developer',
  'Web Developer',
  'Creative Coder',
  'Web Enthusiast',
];
const typingEl = document.getElementById('typing-text');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typingEl.textContent = currentRole.substring(0, charIndex);

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeEffect, delay);
}

typeEffect();

/* ===========================
   4. Projects & Filtering (7 Proyek)
   =========================== */
const projectsData = [
  {
    id: 1,
    title: 'B Inggris — Firts Vlog',
    category: 'binggris',
    categoryLabel: 'B Inggris',
    year: '2026',
    gradient: 'from-emerald-800 via-emerald-600 to-teal-600',
    icon: 'languages',
    shortDesc: 'Materi speaking tentang perkenalan diri.',
    fullDesc: 'Ringkasan materi Speaking dan Tenses Bahasa Inggris tentang memperkenalkan diri serta poin penting untuk latihan cepat.',
    tags: ['B Inggris', 'Speaking'],
    demoUrl: 'https://drive.google.com/file/d/1Sa3hXEqpHUxpx2zDIaUWVBrNLX0zcPMA/view?usp=drive_link',
    repoUrl: '#',
  },
  {
    id: 2,
    title: 'B Inggris — Second Vlog',
    category: 'binggris',
    categoryLabel: 'B Inggris',
    year: '2026',
    gradient: 'from-slate-800 via-emerald-800 to-teal-700',
    icon: 'book-marked',
    shortDesc: 'Materi speaking tentang aktifitas sehari-hari di Pondok.',
    fullDesc: 'Ringkasan materi Speaking dan Tenses Bahasa Inggris tentang memperkenalkan diri serta aktifitas harian di Pondok.',
    tags: ['B Inggris', 'Speaking'],
    demoUrl: 'https://drive.google.com/file/d/1rUq37wrTBnD3UsbNInGJjiMk1GhutwU8/view?usp=drive_link',
    repoUrl: '#',
  },
  {
    id: 3,
    title: 'B Inggris — Third Vlog',
    category: 'binggris',
    categoryLabel: 'B Inggris',
    year: '2026',
    gradient: 'from-emerald-900 via-teal-800 to-slate-800',
    icon: 'file-text',
    shortDesc: 'Materi speaking tentang Keluarga.',
    fullDesc: 'Ringkasan materi Speaking dan Tenses Bahasa Inggris tentang Keluarga.',
    tags: ['B Inggris', 'Speaking'],
    demoUrl: 'https://drive.google.com/file/d/1d6UiG0-HNJPGlXJiBJi6MreKvb-DcBuB/view?usp=drive_link',
    repoUrl: '#',
  },
  {
    id: 4,
    title: 'B Inggris — Fourth Vlog',
    category: 'binggris',
    categoryLabel: 'B Inggris',
    year: '2026',
    gradient: 'from-emerald-900 via-teal-800 to-slate-800',
    icon: 'file-text',
    shortDesc: 'Materi speaking tentang Drama.',
    fullDesc: 'Ringkasan materi Speaking dan Tenses Bahasa Inggris tentang Drama Pentas Perhutanan.',
    tags: ['B Inggris', 'Speaking'],
    demoUrl: 'https://drive.google.com/file/d/1qmjXl2VCxYAGCALrAvhsfxJbkGMVevyB/view?usp=drive_link',
    repoUrl: '#',
  },
  {
    id: 7,
    title: 'Aplikasi React HabitFlow',
    category: 'app',
    categoryLabel: 'Aplikasi Web',
    year: '2025',
    gradient: 'from-teal-900 via-emerald-800 to-amber-800',
    icon: 'notebook-pen',
    shortDesc: 'Aplikasi HabitFlow untuk Mengelola Kebiasaan Belajar.',
    fullDesc: 'Membantu menyimpan catatan harian, daftar target belajar, dan ringkasan materi dalam satu tampilan yang simple',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    demoUrl: 'https://habitflow-ammar-banu.vercel.app/',
    repoUrl: 'https://github.com',
  },
  {
    id: 6,
    title: 'Certificate Web Development',
    category: 'Certificate',
    categoryLabel: 'Certificate',
    year: '2025',
    gradient: 'from-emerald-800 via-teal-800 to-slate-900',
    icon: 'kanban',
    shortDesc: 'Sertifikat penyelesaian kursus Web Development.',
    fullDesc: 'Bukti Kelulusan Kursus Web Development dengan tingkatan 6 Level.',
    tags: ['Menyelesaikan 6 Level Belajar Web Development'],
    demoUrl: 'https://drive.google.com/file/d/12n8FNdFPmztcvc1D_HKStxfYIzxjDf8J/view?usp=drive_link',
    repoUrl: 'https://github.com',
  },
  
];

const projectsGrid = document.getElementById('projects-grid');

function attachTiltEffect() {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
      const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

function renderProjects(filter = 'all') {
  const list = filter === 'all'
    ? projectsData
    : projectsData.filter((item) => item.category === filter);

  projectsGrid.innerHTML = list.map((project) => `
    <article class="project-card glass-card rounded-3xl overflow-hidden flex flex-col justify-between group cursor-pointer" onclick="openModal(${project.id})">
      <div>
        <div class="h-48 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between relative overflow-hidden">
          <div class="flex justify-between items-center z-10">
            <span class="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-white text-xs font-semibold">
              ${project.categoryLabel}
            </span>
            <span class="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </span>
          </div>
          <div class="z-10 text-amber-200">
            <i data-lucide="${project.icon}" class="w-10 h-10 opacity-90 group-hover:scale-110 transition-transform duration-300"></i>
          </div>
          <div class="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl"></div>
        </div>

        <div class="p-6 space-y-3">
          <h3 class="font-display text-xl font-bold group-hover:text-brand-500 transition-colors">${project.title}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
            ${project.shortDesc}
          </p>
        </div>
      </div>

      <div class="px-6 pb-6 pt-2 flex flex-wrap gap-2">
        ${project.tags.map((tag) => `
          <span class="px-2.5 py-1 rounded-lg bg-emerald-950/5 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300">
            ${tag}
          </span>
        `).join('')}
      </div>
    </article>
  `).join('');

  lucide.createIcons();
  attachTiltEffect();
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.remove('active', 'bg-brand-600', 'text-white', 'shadow-md', 'shadow-emerald-950/20');
      b.classList.add('glass-card');
    });
    btn.classList.add('active', 'bg-brand-600', 'text-white', 'shadow-md', 'shadow-emerald-950/20');
    btn.classList.remove('glass-card');
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

/* ===========================
   5. Modal Detail
   =========================== */
const modal = document.getElementById('project-modal');
const modalBox = document.getElementById('modal-box');
const modalBanner = document.getElementById('modal-banner');
const closeModalBtn = document.getElementById('close-modal');

function openModal(id) {
  const project = projectsData.find((item) => item.id === id);
  if (!project) return;

  modalBanner.className = `h-52 w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center relative text-amber-200`;
  document.getElementById('modal-icon').setAttribute('data-lucide', project.icon);
  document.getElementById('modal-category').textContent = project.categoryLabel;
  document.getElementById('modal-year').textContent = project.year;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-desc').textContent = project.fullDesc;
  document.getElementById('modal-demo').href = project.demoUrl;
  document.getElementById('modal-repo').href = project.repoUrl;
  document.getElementById('modal-tags').innerHTML = project.tags
    .map((tag) => `<span class="px-3 py-1 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold">${tag}</span>`)
    .join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();

  requestAnimationFrame(() => {
    modalBox.classList.remove('scale-95', 'opacity-0');
    modalBox.classList.add('scale-100', 'opacity-100');
  });
}

function closeModal() {
  modalBox.classList.remove('scale-100', 'opacity-100');
  modalBox.classList.add('scale-95', 'opacity-0');
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 200);
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

/* ===========================
   6. Scroll Reveal & Back to Top
   =========================== */
const revealEls = document.querySelectorAll('.reveal');
const backToTop = document.getElementById('back-to-top');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));

window.addEventListener('scroll', () => {
  if (window.scrollY > 450) {
    backToTop.classList.remove('opacity-0', 'pointer-events-none');
  } else {
    backToTop.classList.add('opacity-0', 'pointer-events-none');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===========================
   7. Toast & Form Handlers (EmailJS)
   =========================== */
let toastTimer;

function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0');
  }, 3500);
}

document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const submitBtn = this.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.innerHTML;
  const name = document.getElementById('name').value.trim();

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Mengirim...</span>';

  // Ganti SERVICE_ID dan TEMPLATE_ID sesuai akun EmailJS kamu
  emailjs.sendForm('service_e3689x7', 'template_nk7nnqo', this)
    .then(() => {
      showToast(`Terima kasih ${name}! Pesan Anda telah terkirim ke Gmail.`);
      this.reset();
    })
    .catch((error) => {
      console.error('EmailJS Error:', error);
      showToast('Maaf, gagal mengirim pesan. Silakan coba lagi.');
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      lucide.createIcons();
    });
});

function downloadCV() {
  showToast('Mengunduh CV Dzaky Ammar Banu (PDF)...');
}