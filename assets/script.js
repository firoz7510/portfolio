
document.documentElement.setAttribute('data-theme', localStorage.getItem('theme')||'dark');
function toggleTheme(){
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.getElementById('themeBtn').innerText = next === 'dark' ? 'Dark' : 'Light';
}
window.addEventListener('DOMContentLoaded', ()=>{
  // reveal animations
  document.querySelectorAll('.fade-up').forEach((el, idx)=>{
    setTimeout(()=>el.classList.add('visible'), 120*idx);
  });
  // set theme button label
  const cur = document.documentElement.getAttribute('data-theme');
  document.getElementById('themeBtn').innerText = cur === 'dark' ? 'Dark' : 'Light';
});
