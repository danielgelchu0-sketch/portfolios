// ─── DARK MODE TOGGLE ──────────────────────────────────────────

const themeToggle = document.getElementById('themeToggle');

// Check if user previously chose dark mode and apply it
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  // Toggle the 'dark' class on <body>
  document.body.classList.toggle('dark');

  const isDark = document.body.classList.contains('dark');

  // Update the button icon
  themeToggle.textContent = isDark ? '☀️' : '🌙';

  // Remember the user's choice across page refreshes
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});