document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    const target = link.getAttribute('href');
    if (target.startsWith('#')) {
      e.preventDefault();
      document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Modal functions
window.openModal = (title, link) => {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalLink').href = link;
  document.getElementById('modal').classList.add('show');
};

window.closeModal = () => {
  document.getElementById('modal').classList.remove('show');
};

document.getElementById('modal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal')) closeModal();
});

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', e => {
  e.preventDefault();
  const root = document.documentElement;
  const isDark = root.style.getPropertyValue('--bg') === '#0f1724';
  root.style.setProperty('--bg', isDark ? '#f7fbff' : '#0f1724');
  root.style.setProperty('--card', isDark ? '#ffffff' : '#0b1220');
  root.style.setProperty('--muted', isDark ? '#555' : '#9aa4b2');
  root.style.setProperty('--accent', isDark ? '#2563eb' : '#5eead4');
  document.body.style.color = isDark ? '#071126' : '#e6eef6';
});

// Download resume (text file)
window.downloadResume = () => {
  const text = `Anish Kumar Chitturi
2nd year B.Tech (CSE) — IIT Indore
Email: chitturi.ak.1512@gmail.com
GitHub: https://github.com/AnishKumarChitturi1272

Skills: C, C++, Python, HTML, CSS, JS, Node.js, Express.js, MySQL, Git

Projects:
 - AI vs Real: https://github.com/AnishKumarChitturi1272/Induction-Task-ML
 - Hobby Predictor: https://github.com/AnishKumarChitturi1272/Hobby_Predictor_Anish
 - Smart City DBMS: https://github.com/SmartCity-DBMS-Project/smart-city
 - Google Clone: https://github.com/AnishKumarChitturi1272/Google-Clone`;

  const blob = new Blob([text], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Anish_K_Chitturi_resume.txt';
  link.click();
};
