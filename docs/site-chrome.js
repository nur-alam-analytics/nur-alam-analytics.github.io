// Load IBM Carbon on pages that do not already include it.
// Keep the shared design system in a predictable cascade on every page.
(()=>{
 const head=document.head;
 if(!head)return;
 const links=()=>Array.from(head.querySelectorAll('link[rel="stylesheet"]'));
 const isFont=link=>(link.getAttribute('href')||'').includes('fonts.googleapis.com');
 let all=links();
 let carbon=all.find(link=>(link.getAttribute('href')||'').includes('ibm-carbon.css'));
 if(!carbon){
  carbon=document.createElement('link');
  carbon.rel='stylesheet';
  carbon.href='/ibm-carbon.css?v=20261207-shared-system-10';
  carbon.dataset.ibmCarbon='true';
 }
 carbon.setAttribute('href','/ibm-carbon.css?v=20261207-shared-system-10');
 const firstNonFont=links().find(link=>link!==carbon&&!isFont(link));
 head.insertBefore(carbon,firstNonFont||null);
 all=links();
 let chromeLinks=all.filter(link=>(link.getAttribute('href')||'').includes('site-chrome.css'));
 let chrome=chromeLinks.shift();
 chromeLinks.forEach(link=>link.remove());
 if(!chrome){
  chrome=document.createElement('link');
  chrome.rel='stylesheet';
  chrome.href='/site-chrome.css?v=20261207-shared-system-10';
 }
 chrome.setAttribute('href','/site-chrome.css?v=20261207-shared-system-10');
 head.appendChild(chrome);
})();

(()=>{
 const header=document.querySelector('.site-header');
 if(header){
  header.innerHTML='<div class="header-inner"><a class="wordmark" href="/" aria-label="Nur A Alam homepage"><img class="brand-logo" src="/assets/nur-a-alam-logo.svg" alt="Nur A Alam, Customer and Commercial Analytics"></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation"><span></span><span></span></button><nav class="primary-nav" id="primary-nav" aria-label="Primary navigation"></nav><a class="header-cta" href="https://calendar.app.google/LdCVdnU4sUNcJBuE7" target="_blank" rel="noopener noreferrer"><span class="header-cta-full">Book a Free 20-Min Fit Review</span><span class="header-cta-short">Free 20-min review</span><span aria-hidden="true">↗</span></a></div>';
 }
 const pagePath=window.location.pathname;
 const pageH1=(document.querySelector('main h1')?.textContent||'').trim();
 const ctaCopy=(()=>{
  if(pagePath==='/')return {eyebrow:'BRING ONE COMMERCIAL QUESTION',title:'Let’s find out what the data can tell you.',body:'We will discuss what you are trying to improve, which data may help answer it and whether a focused analytics project makes sense, so you leave with a clearer next step either way.',primary:'Book a Free 20-Minute Analytics Fit Review',secondary:'Explore free tools & calculators'};
  if(pagePath.startsWith('/services/'))return pagePath==='/services/'?{eyebrow:'TURN CUSTOMER DATA INTO COMMERCIAL ACTION',title:'Which customer or growth decision needs a clearer answer?',body:'Tell me what you are trying to improve. We can explore whether retention, lifetime value, churn, marketing contribution or demand analysis is the right place to start.',primary:'Discuss your analytics challenge',secondary:'Explore free tools & calculators'}:{eyebrow:'MAKE THIS CAPABILITY WORK FOR YOUR BUSINESS',title:'How could this capability support a better business decision?',body:pageH1?'If “'+pageH1+'” is a priority, we can discuss the data, analysis and practical next step that would help you make a better-informed decision.':'Tell me what you are trying to improve. We can explore the data, analysis and practical next step that would help you make a better-informed decision.',primary:'Discuss your analytics challenge',secondary:'Explore free tools & calculators'};
  if(pagePath.startsWith('/projects/'))return {eyebrow:'HAVE A QUESTION LIKE THIS?',title:'Let’s explore what your own data could reveal.',body:'Bring a commercial question, and we can identify the evidence, analysis and practical next step that would help answer it.',primary:'Discuss a project',secondary:'Explore specialist services'};
  if(pagePath.startsWith('/sample-reports/'))return {eyebrow:'FROM REPORTING TO DECISION',title:'What would you want your data to explain?',body:'Use these examples as a starting point for a focused conversation about the decisions, measures and customer patterns that matter to your business.',primary:'Discuss your reporting needs',secondary:'Explore free tools & calculators'};
  if(pagePath.startsWith('/about/'))return {eyebrow:'WORK DIRECTLY WITH YOUR ANALYTICS PARTNER',title:'Let’s start with the business question.',body:'Tell me what you want to understand or improve. We can assess the data, the decision and whether a focused analytics project is a sensible next step.',primary:'Book a Free 20-Minute Analytics Fit Review',secondary:'Explore specialist services'};
  if(pagePath.startsWith('/resources/')||pagePath.startsWith('/tools/'))return {eyebrow:'PUT YOUR RESULTS IN CONTEXT',title:'Need help turning a calculation into a decision?',body:'If a result raises a bigger question about customers, profitability or growth, we can discuss what additional analysis would make the answer more useful.',primary:'Discuss what your results mean',secondary:'Explore specialist services'};
  if(pagePath.startsWith('/insights/'))return {eyebrow:'TAKE THE NEXT STEP',title:'How does this analysis apply to your business?',body:pageH1?'If “'+pageH1+'” connects to a decision you are facing, let’s discuss what your own customer and commercial data can tell you.':'If this analysis connects to a decision you are facing, let’s discuss what your own customer and commercial data can tell you.',primary:'Discuss your business question',secondary:'Explore free tools & calculators'};
  if(pagePath.startsWith('/faq/'))return {eyebrow:'STILL HAVE A QUESTION?',title:'Let’s talk through your situation.',body:'Share the decision you are trying to make and we can work out whether a focused analytics conversation would be useful.',primary:'Book a Free 20-Minute Analytics Fit Review',secondary:'Explore specialist services'};
  return null;
 })();
 const ctaMarkup=ctaCopy?'<section class="global-contact-cta" aria-labelledby="global-contact-title"><div class="global-contact-inner"><div class="global-contact-copy"><p class="global-contact-eyebrow">'+ctaCopy.eyebrow+'</p><h2 id="global-contact-title">'+ctaCopy.title+'</h2><p>'+ctaCopy.body+'</p></div><div class="global-contact-actions"><a class="global-cta-primary" href="https://calendar.app.google/LdCVdnU4sUNcJBuE7" target="_blank" rel="noopener noreferrer">'+ctaCopy.primary+' <span aria-hidden="true">↗</span></a><a class="global-cta-secondary" href="'+(ctaCopy.secondary.includes('specialist')?'/services/':'/resources/')+'">'+ctaCopy.secondary+' <span aria-hidden="true">↗</span></a></div></div></section>':'';
 const existingCtas=Array.from(document.querySelectorAll('.global-contact-cta'));
 let cta=existingCtas.shift()||null;
 existingCtas.forEach(node=>node.remove());
 if(cta&&ctaMarkup){cta.outerHTML=ctaMarkup;cta=document.querySelector('.global-contact-cta');}
 else if(cta)cta.remove();
 else if(ctaMarkup){const ctaHolder=document.createElement('div');ctaHolder.innerHTML=ctaMarkup;cta=ctaHolder.firstElementChild;}
 // Remove legacy top-level footers before inserting the single shared Carbon footer.
 document.querySelectorAll('body > footer').forEach(node=>node.remove());
 const hasMainBookingAction=!!document.querySelector('main a[href^="https://calendar.app.google/"]');
 const hasExistingClosingCta=!!document.querySelector('main .closing, main .cta');
 const showGlobalCta=!!header&&!!cta&&!hasExistingClosingCta&&pagePath!=='/contact/'&&!pagePath.startsWith('/privacy/')&&!pagePath.startsWith('/404')&&!pagePath.startsWith('/home/');
 if(showGlobalCta){
  const main=document.querySelector('main');
  if(main)main.insertAdjacentElement('afterend',cta);
  else document.body.appendChild(cta);
 }

 // Stage two: build a new footer from a clean, independent component.
 const footerMarkup='<footer class="carbon-site-footer" aria-label="Site footer"><div class="carbon-footer-main"><div class="carbon-footer-brand"><a class="carbon-footer-wordmark" href="/" aria-label="Nur A Alam homepage">NUR A ALAM<span> / ANALYTICS</span></a><p>Customer and commercial analytics for clearer decisions, stronger retention and more profitable growth.</p><a class="carbon-footer-book" href="https://calendar.app.google/LdCVdnU4sUNcJBuE7" target="_blank" rel="noopener noreferrer">Book a free 20-minute fit review <span aria-hidden="true">↗</span></a></div><nav class="carbon-footer-column" aria-label="Services and work"><h2>Explore</h2><a href="/services/">Specialist services</a><a href="/projects/">Selected work</a><a href="/sample-reports/">Sample reports</a></nav><nav class="carbon-footer-column" aria-label="Insights and resources"><h2>Learn</h2><a href="/resources/">Free tools &amp; calculators</a><a href="/insights/">The Growth Signal</a><a href="/faq/">Frequently asked questions</a></nav><nav class="carbon-footer-column" aria-label="About and contact"><h2>Connect</h2><a href="/about/">About</a><a href="/contact/">Contact</a><a href="https://www.linkedin.com/in/nur-a-alam-a5b293453/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/nur-alam-analytics" target="_blank" rel="noopener noreferrer">GitHub ↗</a></nav></div><div class="carbon-footer-bottom"><span>© '+new Date().getFullYear()+' Nur A Alam. All rights reserved.</span>'+(pagePath.startsWith("/sample-analysis/")||pagePath.startsWith("/preview/sample-analysis/")?'<span class="carbon-footer-disclosure">Illustrative sample · Synthetic data</span>':"")+'<a href="/privacy/">Privacy</a><a href="#" class="carbon-footer-top">Back to top ↑</a></div></footer>';
 document.querySelectorAll('body > footer.carbon-site-footer').forEach(node=>node.remove());
 const footerHolder=document.createElement('div');footerHolder.innerHTML=footerMarkup;
 document.body.appendChild(footerHolder.firstElementChild);
 const sharedFooter=document.querySelector('.carbon-site-footer');
 if(sharedFooter&&'IntersectionObserver' in window){
  const footerVisibility=new IntersectionObserver(entries=>{
   document.body.classList.toggle('site-footer-in-view',!!entries[0]?.isIntersecting);
  },{threshold:0.01});
  footerVisibility.observe(sharedFooter);
 }
 // Keep the footer booking action only when the page has no booking action in its main content.
 // Keep the footer booking action consistent on every page.

 // Give every public content page a working keyboard skip link.
 const main=document.querySelector('main');
 if(main){
  if(!main.id)main.id='main-content';
  if(!main.hasAttribute('tabindex'))main.setAttribute('tabindex','-1');
  if(!document.querySelector('a.skip-link')){
   const skip=document.createElement('a');
   skip.className='skip-link';
   skip.href='#'+main.id;
   skip.textContent='Skip to main content';
   skip.setAttribute('aria-label','Skip to main content');
   document.body.insertBefore(skip,document.body.firstChild);
  }
 }
 if(!header)return;
 const button=header.querySelector('.menu-toggle');
 const nav=header.querySelector('.primary-nav');
 if(!nav)return;
 const path=window.location.pathname;
 const section=path==='/'||path==='/index.html'?'/':path.startsWith('/about/')?'/about/':path.startsWith('/services/')?'/services/':path.startsWith('/projects/')?'/projects/':path.startsWith('/sample-reports/')?'/sample-reports/':path.startsWith('/insights/')?'/insights/':path.startsWith('/resources/')||path.startsWith('/tools/')?'/resources/':path.startsWith('/contact/')?'/contact/':path.startsWith('/faq/')?'/faq/':null;
 const items=[['/','Home','/'],['/services/','Services','/services/'],['/projects/','Selected Work','/projects/'],['/sample-reports/','Sample Reports','/sample-reports/'],['/resources/','Free Tools','/resources/'],['/insights/','The Growth Signal','/insights/'],['/about/','About','/about/']];
 nav.innerHTML=items.map(([href,label,activePath])=>{const active=section===activePath;return '<a href="'+href+'"'+(active?' class="active" aria-current="page"':'')+'>'+label+'</a>'}).join('');
 const fullCta=header.querySelector('.header-cta-full');
 if(fullCta)fullCta.textContent='Book a Free 20-Min Fit Review';

 const closeNav=()=>{if(!button)return;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open')};
 if(button){
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));button.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('is-open',!open)});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
  document.addEventListener('click',event=>{if(!header.contains(event.target))closeNav()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('is-open')){closeNav();button.focus()}});
  window.addEventListener('resize',()=>{if(window.innerWidth>1120)closeNav()});
 }

 // Accessible playback control for the decorative hero video.
 const video=document.querySelector('.workflow-video');
 if(video){
  const frame=video.closest('.video-frame');
  const control=document.createElement('button');control.type='button';control.className='hero-video-toggle';control.setAttribute('aria-label','Pause background video');control.setAttribute('aria-pressed','true');control.textContent='Ⅱ';
  frame.appendChild(control);
  const syncControl=()=>{const playing=!video.paused;control.textContent=playing?'Ⅱ':'▶';control.setAttribute('aria-label',playing?'Pause background video':'Play background video');control.setAttribute('aria-pressed',String(playing))};
  video.addEventListener('play',syncControl);
  video.addEventListener('pause',syncControl);
  control.addEventListener('click',()=>{if(video.paused){const promise=video.play();if(promise&&promise.catch)promise.catch(()=>syncControl())}else video.pause()});
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)video.pause();
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!video.paused)video.pause()});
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
