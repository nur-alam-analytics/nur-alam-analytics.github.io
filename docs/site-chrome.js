// Load IBM Carbon on pages that do not already include it.
(()=>{const href='/ibm-carbon.css?v=20261206-shared-nav-1';const existing=document.querySelector('link[rel="stylesheet"][href*="/ibm-carbon.css"],link[data-ibm-carbon]');if(!existing){const link=document.createElement('link');link.rel='stylesheet';link.href=href;link.dataset.ibmCarbon='true';document.head.appendChild(link)}})();

(()=>{
 const header=document.querySelector('.site-header');
 if(!header)return;
 const button=header.querySelector('.menu-toggle');
 const nav=header.querySelector('.primary-nav');
 if(!nav)return;
 const path=window.location.pathname;
 const section=path==='/'||path==='/index.html'?'/':path.startsWith('/about/')?'/about/':path.startsWith('/services/')?'/services/':path.startsWith('/projects/')?'/projects/':path.startsWith('/sample-reports/')?'/sample-reports/':path.startsWith('/insights/')?'/insights/':path.startsWith('/resources/')||path.startsWith('/tools/')?'/resources/':path.startsWith('/contact/')?'/contact/':path.startsWith('/faq/')?'/faq/':null;
 const items=[['/','Home','/'],['/services/','Services','/services/'],['/projects/','Selected Work','/projects/'],['/sample-reports/','Sample Reports','/sample-reports/'],['/resources/','Free Tools','/resources/'],['/insights/','The Growth Signal','/insights/'],['/about/','About','/about/']];
 nav.innerHTML=items.map(([href,label,activePath])=>{const active=section===activePath;return '<a href="'+href+'"'+(active?' class="active" aria-current="page"':'')+'>'+label+'</a>'}).join('');
 const fullCta=header.querySelector('.header-cta-full');
 if(fullCta)fullCta.textContent='Book a Free 20-Minute Analytics Fit Review';

 const closeNav=()=>{if(!button)return;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open')};
 if(button){
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));button.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('is-open',!open)});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
  document.addEventListener('click',event=>{if(!header.contains(event.target))closeNav()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeNav()});
  window.addEventListener('resize',()=>{if(window.innerWidth>1120)closeNav()});
 }

 // Accessible playback control for the decorative hero video.
 const video=document.querySelector('.workflow-video');
 if(video){
  const frame=video.closest('.video-frame');
  const control=document.createElement('button');control.type='button';control.className='hero-video-toggle';control.setAttribute('aria-label','Pause background video');control.setAttribute('aria-pressed','true');control.textContent='Pause video';
  frame.appendChild(control);
  const setPaused=paused=>{if(paused){video.pause();control.textContent='Play video';control.setAttribute('aria-label','Play background video');control.setAttribute('aria-pressed','false')}else{const promise=video.play();if(promise&&promise.catch)promise.catch(()=>{});control.textContent='Pause video';control.setAttribute('aria-label','Pause background video');control.setAttribute('aria-pressed','true')}};
  control.addEventListener('click',()=>setPaused(!video.paused));
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)setPaused(true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!video.paused)setPaused(true)});
 }

 // Pause/resume the decorative brand strip; keyboard users get the same control.
 const marquee=document.querySelector('.brand-marquee-track');
 if(marquee){
  const region=marquee.closest('.brand-marquee');
  const control=document.createElement('button');control.type='button';control.className='brand-marquee-toggle';control.textContent='Pause logos';control.setAttribute('aria-pressed','false');control.setAttribute('aria-label','Pause moving brand logos');
  region.appendChild(control);
  control.addEventListener('click',()=>{const paused=marquee.style.animationPlayState==='paused';marquee.style.animationPlayState=paused?'running':'paused';control.textContent=paused?'Pause logos':'Play logos';control.setAttribute('aria-pressed',String(!paused));control.setAttribute('aria-label',paused?'Pause moving brand logos':'Play moving brand logos')});
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){marquee.style.animationPlayState='paused';control.hidden=true}
 }
})();

// Google Analytics 4: preserve the existing shared visitor measurement.
(function(){
 const measurementId='G-B2L9D2SNRD';
 if(window.__ga4Initialized)return;
 window.__ga4Initialized=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 window.gtag('config',measurementId);
 const script=document.createElement('script');script.async=true;
 script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
 document.head.appendChild(script);
})();
