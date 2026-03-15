/*
  script.js
  ---------
  JavaScript for the portfolio website.
*/

// Short helper to make query selections less verbose
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// Store references to commonly used elements
const navLinks = $$('.nav__link');
const navList = $('#navList');
const navToggle = $('#navToggle');
const themeToggle = $('#themeToggle');
const scrollToProjectsBtn = $('#scrollToProjects');
const projectButtons = $$('[data-project]');
const docList = $('#docList');
const photoGallery = $('#photoGallery');
const modal = $('#projectModal');
const modalTitle = $('#modalTitle');
const modalBody = $('#modalBody');
const modalCloseButtons = $$('[data-close]');
const yearEl = $('#year');
const contactForm = $('#contactForm');
const formNote = $('#formNote');

// List of documents that can be viewed or downloaded.
const documents = [
  {
    title: '10th marksheet',
    file: 'marksheet/10th marksheet.pdf',
    type: 'pdf',
  },
  {
    title: '10th certificate',
    file: 'marksheet/10th  certificate.pdf',
    type: 'pdf',
  },
  {
    title: '12th marksheet',
    file: 'marksheet/12th marksheet.pdf',
    type: 'pdf',
  },
  {
    title: '12th certificate',
    file: 'marksheet/12th certificate.pdf',
    type: 'pdf',
  },
  {
    title: 'AKTU result',
    file: 'marksheet/AKTU Result.pdf',
    type: 'pdf',
  },
  {
    title: 'Aadhar card (ID)',
    file: 'Identity Proof/adharcard.pdf',
    type: 'pdf',
  },
  {
    title: 'College ID',
    file: 'Identity Proof/CollegeID.pdf',
    type: 'pdf',
  },
  {
    title: 'Residential proof',
    file: 'Identity Proof/Residential 1.pdf',
    type: 'pdf',
  },
  {
    title: 'ISRO certificate (sample)',
    file: 'certification/isro Certificate.pdf',
    type: 'pdf',
  },
  {
    title: 'Online course certificate',
    file: 'certification/HP Life.pdf',
    type: 'pdf',
  },
  {
    title: 'Certificate image 1',
    file: 'certification/c1.jpg',
    type: 'image',
  },
  {
    title: 'Certificate image 2',
    file: 'certification/c2.jpg',
    type: 'image',
  },
  {
    title: 'Certificate image 3',
    file: 'certification/c3.jpg',
    type: 'image',
  },
  {
    title: 'Certificate image 4',
    file: 'certification/c4.jpg',
    type: 'image',
  },
  {
    title: 'Certificate image 5',
    file: 'certification/c5.jpg',
    type: 'image',
  },
  {
    title: 'Certificate image 6',
    file: 'certification/c6.jpg',
    type: 'image',
  },
  {
    title: 'Provisional certificate',
    file: 'certification/provisional_certificate.png',
    type: 'image',
  },
  {
    title: 'Yoga certificate image',
    file: 'certification/yoga.jpg',
    type: 'image',
  },
];

// Small gallery of college moment photos.
// To add more, place the file in the "College Moments images" folder and add it to this list.
const galleryPhotos = [
  { title: 'Campus moment 1', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.18 PM.jpeg' },
  { title: 'Campus moment 2', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.20 PM.jpeg' },
  { title: 'Campus moment 3', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.21 PM.jpeg' },
  { title: 'Campus moment 4', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.22 PM.jpeg' },
  { title: 'Campus moment 5', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.24 PM (1).jpeg' },
  { title: 'Campus moment 6', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.24 PM.jpeg' },
  { title: 'Campus moment 7', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.35 PM (1).jpeg' },
  { title: 'Campus moment 8', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.35 PM (2).jpeg' },
  { title: 'Campus moment 9', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.35 PM.jpeg' },
  { title: 'Campus moment 10', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.36 PM (1).jpeg' },
  { title: 'Campus moment 11', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.36 PM (2).jpeg' },
  { title: 'Campus moment 12', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.36 PM.jpeg' },
  { title: 'Campus moment 13', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.37 PM (1).jpeg' },
  { title: 'Campus moment 14', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.37 PM (2).jpeg' },
  { title: 'Campus moment 15', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.37 PM (3).jpeg' },
  { title: 'Campus moment 16', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.37 PM.jpeg' },
  { title: 'Campus moment 17', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.38 PM (1).jpeg' },
  { title: 'Campus moment 18', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.38 PM (2).jpeg' },
  { title: 'Campus moment 19', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.38 PM.jpeg' },
  { title: 'Campus moment 20', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.39 PM (1).jpeg' },
  { title: 'Campus moment 21', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.39 PM (2).jpeg' },
  { title: 'Campus moment 22', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.39 PM.jpeg' },
  { title: 'Campus moment 23', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.40 PM (1).jpeg' },
  { title: 'Campus moment 24', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.40 PM (2).jpeg' },
  { title: 'Campus moment 25', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.40 PM (3).jpeg' },
  { title: 'Campus moment 26', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.41 PM (1).jpeg' },
  { title: 'Campus moment 27', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.41 PM (2).jpeg' },
  { title: 'Campus moment 28', file: 'College Moments images/WhatsApp Image 2026-03-15 at 5.15.41 PM.jpeg' },
];

// A small list of demo project details used in the modal.
// Replace the URLs and descriptions with your actual projects.
const projectDetails = {
  portfolio: {
    title: 'Portfolio Website',
    description:
      'This portfolio is built with HTML, CSS, and JavaScript. It demonstrates a responsive layout, smooth scrolling, and a simple modal.

Feel free to clone the structure and update the content for your own projects.',
  },
  'task-tracker': {
    title: 'Task Tracker App',
    description:
      'A simple task tracker that allows you to add and remove tasks. It uses localStorage so your tasks stay even after refreshing the page.',
  },
  weather: {
    title: 'Weather Dashboard',
    description:
      'A weather dashboard that consumes a public API and shows current conditions and a short forecast. It can be extended to support multiple cities.',
  },
};

// Smooth scrolling with active nav link highlighting
const sections = $$('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 110;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove('nav__link--active'));
      const activeLink = $(`.nav__link[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add('nav__link--active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// Close mobile nav when clicking a link
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('nav__list--open');
  });
});

// Mobile nav toggle
navToggle.addEventListener('click', () => {
  navList.classList.toggle('nav__list--open');
});

// Theme toggle (dark/light) saved to localStorage so it persists across reloads.
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☀️' : '🌙';
  themeToggle.querySelector('.theme-toggle__text').textContent = isDark ? 'Light' : 'Dark';
  localStorage.setItem('theme', theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme);
    return;
  }
  // Default: prefer dark mode if system prefers dark
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// Scroll to projects section when button pressed
scrollToProjectsBtn.addEventListener('click', () => {
  const projectsSection = document.querySelector('#projects');
  if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
});

// Modal helpers
function openModal(content) {
  modal.classList.add('modal--open');
  modal.setAttribute('aria-hidden', 'false');

  modalTitle.textContent = content.title;

  if (content.type === 'image') {
    // Show a full-width image inside the modal
    const imageUrl = encodeURI(content.url);
    modalBody.innerHTML = `<img src="${imageUrl}" alt="${content.title}" style="width:100%; height:auto; border-radius: 12px;" loading="lazy" />`;
  } else if (content.type === 'pdf') {
    const url = encodeURI(content.url);
    modalBody.innerHTML = `
      <p>${content.description || 'You can download this document using the link below.'}</p>
      <p><a href="${url}" target="_blank" rel="noopener" class="btn btn--primary">Open / Download</a></p>
    `;
  } else {
    modalBody.innerHTML = `<p>${(content.description || '').replace(/\n/g, '<br><br>')}</p>`;
  }

  // Keep focus inside the modal while it is open.
  const firstFocusable = modal.querySelector('button');
  if (firstFocusable) firstFocusable.focus();
}

function closeModal() {
  modal.classList.remove('modal--open');
  modal.setAttribute('aria-hidden', 'true');
}

// Open external links safely without breaking the click handler.
function openExternal(event, url) {
  event.preventDefault();
  window.open(url, '_blank', 'noopener');
}

function renderDocuments() {
  if (!docList) return;

  documents.forEach((doc) => {
    const item = document.createElement('div');
    item.className = 'doc-item';

    const name = document.createElement('span');
    name.className = 'doc-item__name';
    name.textContent = doc.title;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn--secondary doc-item__action';
    button.textContent = 'View';
    button.addEventListener('click', () => {
      openModal({
        title: doc.title,
        type: doc.type,
        url: doc.file,
        description:
          'This document is stored locally in the project folder. You can download it from the modal.',
      });
    });

    const link = document.createElement('a');
    link.className = 'btn btn--ghost doc-item__action';
    link.href = encodeURI(doc.file);
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Download';

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '0.5rem';
    actions.append(button, link);

    item.append(name, actions);
    docList.append(item);
  });
}

function renderMarksheetStack() {
  const stackContainer = document.querySelector('#marksheetStack');
  if (!stackContainer) return;

  const marksheetDocs = documents.filter((doc) => doc.file.startsWith('marksheet/'));

  marksheetDocs.forEach((doc, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'stacked-doc';
    card.style.zIndex = 10 + index;

    const label = document.createElement('span');
    label.className = 'stacked-doc__label';
    label.textContent = doc.title;

    card.appendChild(label);

    // Store title for CSS tooltip preview
    card.setAttribute('data-title', doc.title);

    card.addEventListener('click', () => {
      openModal({
        title: doc.title,
        type: doc.type,
        url: doc.file,
        description: 'This is one of my marksheets. It is stored locally in the project folder.',
      });
    });

    stackContainer.appendChild(card);
  });
}

function renderGalleryPhotos() {
  if (!photoGallery) return;

  galleryPhotos.forEach((photo) => {
    const wrapper = document.createElement('button');
    wrapper.type = 'button';
    wrapper.className = 'photo-thumb';
    wrapper.title = photo.title;

    const img = document.createElement('img');
    img.src = encodeURI(photo.file);
    img.alt = photo.title;
    img.loading = 'lazy';

    wrapper.appendChild(img);
    wrapper.addEventListener('click', () => {
      openModal({
        title: photo.title,
        type: 'image',
        url: photo.file,
      });
    });

    photoGallery.appendChild(wrapper);
  });
}

function initGallery() {
  renderDocuments();
  renderMarksheetStack();
  renderGalleryPhotos();
}

modalCloseButtons.forEach((btn) => {
  btn.addEventListener('click', closeModal);
});

modal.addEventListener('click', (event) => {
  if (event.target.dataset.close === 'true') {
    closeModal();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('modal--open')) {
    closeModal();
  }
});

// Project demo buttons open the modal with sample content.
projectButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const projectKey = button.dataset.project;
    const content = projectDetails[projectKey];

    if (!content) {
      openModal({
        title: 'Demo not available',
        description: 'This project demo does not exist yet. Replace the data in script.js to show a demo description.',
      });
      return;
    }

    openModal(content);
  });
});

// Contact form submission logic.
// This is a simple front-end simulation that would normally send data to a backend.
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const message = $('#message').value.trim();

  if (!name || !email || !message) {
    formNote.textContent = 'Please fill in all fields.';
    return;
  }

  // In a real app, you'd use fetch() to send to a server.
  formNote.textContent = 'Thanks! Your message has been received (simulated).';
  contactForm.reset();

  setTimeout(() => {
    formNote.textContent = '';
  }, 5000);
});

// Set current year in the footer.
yearEl.textContent = new Date().getFullYear();

// Build the document gallery and photo gallery.
initGallery();

// Initialize theme selection after all scripts are loaded.
initTheme();
