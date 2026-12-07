/* Accessible mobile navigation for pages that do not already provide it */
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('header');
 if(!header)return;
 const nav=header.querySelector('nav');
 if(!nav)return;
 if(header.querySelector('button.menu'))return;
 const button=document.createElement('button');
 button.className='menu';button.type='button';
 button.setAttribute('aria-label','Toggle navigation');
 button.setAttribute('aria-expanded','false');
 button.setAttribute('aria-controls',nav.id||'site-navigation');
 button.textContent='☰';
 if(!nav.id)nav.id='site-navigation';
 nav.parentNode.insertBefore(button,nav);
 button.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));
  button.textContent=open?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='☰';
 }));
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
   nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='☰';button.focus();
  }
 });
});
