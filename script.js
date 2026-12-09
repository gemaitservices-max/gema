const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle?.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mainNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
const searchInput=document.getElementById('searchInput');
const filters=document.getElementById('filters');
const cards=[...document.querySelectorAll('.article-card')];
const noResults=document.getElementById('noResults');
let activeFilter='Tous';
function updateArticles(){const term=(searchInput?.value||'').trim().toLocaleLowerCase('fr');let shown=0;cards.forEach(card=>{const category=card.dataset.category;const text=(card.dataset.search+' '+card.innerText).toLocaleLowerCase('fr');const visible=(activeFilter==='Tous'||category===activeFilter)&&(!term||text.includes(term));card.hidden=!visible;if(visible)shown++;});if(noResults)noResults.hidden=shown!==0;}
searchInput?.addEventListener('input',updateArticles);
filters?.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{filters.querySelector('.active')?.classList.remove('active');button.classList.add('active');activeFilter=button.dataset.filter;updateArticles();}));
document.getElementById('year').textContent=new Date().getFullYear();