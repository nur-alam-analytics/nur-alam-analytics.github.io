// Load IBM Carbon on pages that do not already include it.
(()=>{const href='/ibm-carbon.css?v=20261206-carbon-1';const existing=document.querySelector('link[rel="stylesheet"][href*="/ibm-carbon.css"],link[data-ibm-carbon]');if(!existing){const link=document.createElement('link');link.rel='stylesheet';link.href=href;link.dataset.ibmCarbon='true';document.head.appendChild(link)}})();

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
  window.addEventListener('resize',()=>{if(window.innerWidth>1120)closeNav()});
 }

 // Homepage-only: a compact, keyboard-accessible mega menu for the site's core work.
 if(document.body.classList.contains('home-page')){
  const explore=document.createElement('button');
  explore.type='button';explore.className='nav-explore-toggle';explore.textContent='Explore';explore.setAttribute('aria-expanded','false');explore.setAttribute('aria-controls','home-mega-menu');
  const menu=document.createElement('div');menu.id='home-mega-menu';menu.className='home-mega-menu';menu.hidden=true;
  menu.innerHTML='<div class="home-mega-column"><span class="home-mega-kicker">ANALYTICS SERVICES</span><a href="/services/customer-churn-prediction-retention/"><strong>Customer retention</strong><small>Churn, repeat purchase and cohorts</small></a><a href="/services/customer-lifetime-value-analytics/"><strong>Customer lifetime value</strong><small>CLV, contribution and payback</small></a><a href="/services/marketing-analytics-commercial-performance/"><strong>Marketing performance</strong><small>Acquisition efficiency and channel profit</small></a><a href="/services/demand-forecasting-inventory-planning/"><strong>Demand planning</strong><small>Forecasting and inventory decisions</small></a></div><div class="home-mega-column"><span class="home-mega-kicker">PROOF &amp; METHODS</span><a href="/projects/"><strong>Selected projects</strong><small>Reproducible analyses and case studies</small></a><a href="/sample-reports/"><strong>Sample reports</strong><small>See how findings are communicated</small></a><a href="/resources/"><strong>Free tools</strong><small>Test your own commercial assumptions</small></a></div><div class="home-mega-column home-mega-feature"><span class="home-mega-kicker">START A CONVERSATION</span><strong>Have a business question?</strong><p>Let's identify the data, analysis and next decision that matter.</p><a class="home-mega-cta" href="https://calendar.app.google/LdCVdnU4sUNcJBuE7" target="_blank" rel="noopener noreferrer">Book a free fit review ↗</a></div>';
  nav.appendChild(explore);nav.appendChild(menu);
  const closeMega=()=>{menu.hidden=true;explore.setAttribute('aria-expanded','false')};
  explore.addEventListener('click',()=>{const open=explore.getAttribute('aria-expanded')==='true';menu.hidden=open;explore.setAttribute('aria-expanded',String(!open))});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMega));
  document.addEventListener('click',e=>{if(!nav.contains(e.target))closeMega()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();closeNav()}});
 }

 // Search covers the actual services, projects, tools and editorial content on this site.
 const searchItems=[
  ['Customer retention and churn','Identify churn risk, repeat-purchase patterns and retention opportunities.','/services/customer-churn-prediction-retention/','Services'],
  ['Customer lifetime value','Understand cohorts, customer value, contribution and payback.','/services/customer-lifetime-value-analytics/','Services'],
  ['Marketing analytics and channel profitability','Compare acquisition cost, contribution and channel payback.','/services/marketing-analytics-commercial-performance/','Services'],
  ['Demand forecasting and inventory planning','Forecast SKU demand and balance availability with working capital.','/services/demand-forecasting-inventory-planning/','Services'],
  ['Customer churn and historical spend project','Inspect model validation, holdout performance and customer analysis.','/projects/customer-churn-clv/','Project'],
  ['StockSense demand planning project','Explore SKU-window backtests, forecast accuracy and trade-offs.','/projects/stocksense-demand-planning/','Project'],
  ['Enterprise retail SQL project','Review source tables, SQL scripts and data-quality checks.','/projects/enterprise-sql-analytics/','Project'],
  ['Sample reports','Review examples of analytical reporting and communication.','/sample-reports/','Resource'],
  ['Free e-commerce calculators and templates','Model retention, channel profitability and customer contribution.','/resources/','Free tools'],
  ['Retention opportunity calculator','Model the commercial impact of repeat purchasing.','/tools/retention-opportunity/','Calculator'],
  ['Marketing channel profitability analyzer','Compare channel acquisition economics and payback.','/tools/channel-profitability/','Calculator'],
  ['Customer profitability calculator','Estimate customer contribution and acquisition payback.','/tools/customer-profitability/','Calculator'],
  ['90-day retention playbook','A practical framework for the first 90 days after an order.','/insights/90-day-retention-playbook/','Insight'],
  ['LTV and CAC','Connect acquisition cost, contribution, payback and cohort quality.','/insights/ltv-cac/','Insight'],
  ['Inventory availability and demand analysis','Distinguish weak demand from products unavailable to buy.','/insights/inventory-availability-demand-analysis/','Insight'],
  ['About Nur A Alam','Learn about the analyst and working approach.','/about/','About'],
  ['Contact and project enquiry','Discuss an analytics requirement and project fit.','/contact/','Contact']
 ];
 const searchButton=document.createElement('button');
 searchButton.type='button';searchButton.className='site-search-trigger';searchButton.setAttribute('aria-label','Search this website');searchButton.innerHTML='<span aria-hidden="true">⌕</span><span class="site-search-label">Search</span>';
 const cta=header.querySelector('.header-cta');header.querySelector('.header-inner').insertBefore(searchButton,cta||null);
 const dialog=document.createElement('dialog');dialog.className='site-search-dialog';dialog.setAttribute('aria-labelledby','site-search-title');
 dialog.innerHTML='<div class="site-search-panel"><div class="site-search-top"><div><p class="home-mega-kicker">SEARCH THE WEBSITE</p><h2 id="site-search-title">What are you looking for?</h2></div><button type="button" class="site-search-close" aria-label="Close search">×</button></div><label class="site-search-field"><span class="sr-only">Search services, projects and resources</span><input type="search" autocomplete="off" placeholder="Try “customer retention” or “forecasting”"></label><p class="site-search-hint">Search services, projects, calculators and insights.</p><div class="site-search-results" role="listbox" aria-label="Search results"></div></div>';
 document.body.appendChild(dialog);
 const input=dialog.querySelector('input');const results=dialog.querySelector('.site-search-results');const closeSearch=dialog.querySelector('.site-search-close');
 function renderResults(query){
  const q=query.trim().toLowerCase();
  const matches=searchItems.filter(item=>!q||(item.join(' ')+' '+item[1]).toLowerCase().includes(q)).slice(0,8);
  results.replaceChildren();
  if(!matches.length){const empty=document.createElement('p');empty.className='site-search-empty';empty.textContent='No matching pages. Try a broader search such as “customer”, “marketing” or “SQL”.';results.appendChild(empty);return}
  matches.forEach(item=>{const a=document.createElement('a');a.className='site-search-result';a.href=item[2];a.setAttribute('role','option');const copy=document.createElement('span');const strong=document.createElement('strong');strong.textContent=item[0];const desc=document.createElement('small');desc.textContent=item[1];copy.append(strong,desc);const tag=document.createElement('em');tag.textContent=item[3];a.append(copy,tag);results.appendChild(a)});
 }
 function openSearch(){if(!dialog.open)dialog.showModal();renderResults(input.value);input.focus()}
 searchButton.addEventListener('click',openSearch);closeSearch.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});input.addEventListener('input',()=>renderResults(input.value));
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();openSearch()}});
 searchButton.title='Search this website (press /)';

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
