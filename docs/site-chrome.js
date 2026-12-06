// Load IBM Carbon on pages that do not already include it.
// The homepage has its own versioned stylesheet link, so do not inject a duplicate.
(()=>{const href='/ibm-carbon.css?v=20261206-carbon-1';const existing=document.querySelector('link[rel="stylesheet"][href*="/ibm-carbon.css"],link[data-ibm-carbon]');if(!existing){const link=document.createElement('link');link.rel='stylesheet';link.href=href;link.setAttribute('data-ibm-carbon','true');document.head.appendChild(link)}})();

(()=>{const header=document.querySelector('.site-header');if(!header)return;const button=header.querySelector('.menu-toggle');const nav=header.querySelector('.primary-nav');if(!nav)return;const path=window.location.pathname;const section=path==='/'||path==='/index.html'?'/':path.startsWith('/about/')?'/about/':path.startsWith('/services/')?'/services/':path.startsWith('/projects/')?'/projects/':path.startsWith('/sample-reports/')?'/sample-reports/':path.startsWith('/insights/')?'/insights/':path.startsWith('/resources/')||path.startsWith('/tools/')?'/resources/':path.startsWith('/contact/')?'/contact/':path.startsWith('/faq/')?'/faq/':null;const items=[['/','Home','/'],['/services/','Services','/services/'],['/projects/','Selected Work','/projects/'],['/sample-reports/','Sample Reports','/sample-reports/'],['/resources/','Free Tools','/resources/'],['/insights/','The Growth Signal','/insights/'],['/about/','About','/about/']];nav.innerHTML=items.map(([href,label,activePath])=>{const active=section===activePath;const current=active?' aria-current="page"':'';return '<a href="'+href+'"'+(active?' class="active"':'')+current+'>'+label+'</a>'}).join('');const fullCta=header.querySelector('.header-cta-full');if(fullCta)fullCta.textContent='Book a Free 20-Minute Analytics Fit Review';if(!button)return;const close=()=>{button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open')};button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));button.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('is-open',!open)});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));document.addEventListener('keydown',event=>{if(event.key==='Escape')close()});window.addEventListener('resize',()=>{if(window.innerWidth>1120)close()})})();

// Google Analytics 4: shared visitor measurement across the website.
(function(){
 const measurementId='G-B2L9D2SNRD';
 if(window.__ga4Initialized)return;
 window.__ga4Initialized=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 window.gtag('config',measurementId);
 const script=document.createElement('script');
 script.async=true;
 script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
 document.head.appendChild(script);
})();
