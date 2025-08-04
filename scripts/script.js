// === THEME TOGGLE & PERSISTENCE ===
const toggleButton = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  toggleButton.textContent = '☀️';
} else {
  toggleButton.textContent = '🌙';
}

toggleButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  toggleButton.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// === SCROLL FADE-IN ANIMATIONS ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

// === SCROLL PROGRESS BAR ===
const scrollProgress = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / height) * 100;
  scrollProgress.style.width = `${scrolled}%`;
});

// === PROJECT MODAL VIEWER ===
const modal = document.getElementById('project-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalDesc = document.getElementById('modal-description');

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalImage.src = card.querySelector('img').src;
    modalDesc.textContent = card.querySelector('p').textContent;
  });
});

closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal.click();
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const projectData = {
      title: card.querySelector('h3').textContent,
      subtitle: card.dataset.subtitle,
      description: card.dataset.description,
      image: card.querySelector('img').src
    };
    localStorage.setItem('selectedProject', JSON.stringify(projectData));
    window.location.href = 'project-detail.html';
  });
});
// Attach to each card click event to store project info
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const project = {
      title: card.querySelector('h3').textContent,
      subtitle: card.querySelector('h4')?.textContent || '',
      description: card.querySelector('p').textContent,
      image: card.querySelector('img').src
    };
    localStorage.setItem('selectedProject', JSON.stringify(project));
    window.location.href = 'project.html'; // or the detail page you're using
  });
});
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const detailSection = document.getElementById('project-detail');
    
    // Grab values from data attributes
    const title = card.dataset.title;
    const description = card.dataset.description;
    const image = card.dataset.image;

    // Populate the project detail section
    document.querySelector('.project-title').textContent = title;
    document.querySelector('.description').textContent = description;
    const img = document.querySelector('.preview img');
    img.src = image;
    img.alt = title;

    // Show the detail section
    detailSection.classList.remove('hidden');
    detailSection.scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelector('.close-button').addEventListener('click', () => {
  document.getElementById('project-detail').classList.add('hidden');
});
document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
});
