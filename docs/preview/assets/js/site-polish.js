/* Shared accessible navigation and page affordances */
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('header');
 const nav=header?.querySelector('nav');
 if(!header||!nav)return;
 if(!nav.id)nav.id='site-navigation';
 let button=header.querySelector('button.menu');
 if(!button){
  button=document.createElement('button');
  button.className='menu';button.type='button';button.textContent='☰';
  button.setAttribute('aria-label','Toggle navigation');
  button.setAttribute('aria-expanded','false');
  button.setAttribute('aria-controls',nav.id);
  nav.parentNode.insertBefore(button,nav);
 }else{
  button.setAttribute('aria-controls',nav.id);
  button.setAttribute('aria-label','Toggle navigation');
 }
 if(button.dataset.sharedNav!=='true'){
  button.dataset.sharedNav='true';
  button.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   button.setAttribute('aria-expanded',String(open));
   button.setAttribute('aria-label',open?'Close navigation':'Open navigation');
   button.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
   nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');button.textContent='☰';
  }));
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&nav.classList.contains('open')){
    nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='☰';button.focus();
   }
  });
 }
 /* Mark the current section for screen readers and visual orientation. */
 const path=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
 nav.querySelectorAll('a').forEach(link=>{
  try{
   const target=new URL(link.href,location.href).pathname.replace(/index\.html$/,'').replace(/\/$/,'');
   const isCurrent=target===path||(path.includes('/case-studies/')&&target.endsWith('/case-studies'));
   if(isCurrent)link.setAttribute('aria-current','page');
   else if(link.getAttribute('aria-current')==='page')link.removeAttribute('aria-current');
  }catch(_){}
 });
});


/* Lightweight, accessible scroll reveals for the shared preview site. */
(()=>{
 const initMotion=()=>{
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  const targets=document.querySelectorAll(
   'main>.hero .hero-copy,main>.hero .portrait-panel,main>.hero .hero-visual,'+
   'main>section,main .section-head,main .grid>.card,main .grid>.study,'+
   'main .grid>.tier,main .grid>.tool,main .case-card,main .feature,'+
   'main .editorial-index-card,main .cta,footer .site-footer'
  );
  if(!targets.length||!('IntersectionObserver' in window))return;
  targets.forEach((el,i)=>{
   if(el.hasAttribute('data-reveal'))return;
   el.setAttribute('data-reveal','');
   if(el.matches('main .grid>*'))el.style.setProperty('--reveal-delay',(Math.min(i%4,3)*75)+'ms');
  });
  document.body.classList.add('motion-ready');
  const observer=new IntersectionObserver((entries)=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('is-visible');
     observer.unobserve(entry.target);
    }
   });
  },{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  targets.forEach(el=>observer.observe(el));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMotion,{once:true});
 else initMotion();
})();
