/* Shared accessible navigation and page affordances */
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('header');
 const nav=header?.querySelector('nav');
 const button=header?.querySelector('button.menu');
 if(!header||!nav||!button)return;
 if(!nav.id)nav.id='site-navigation';
 button.setAttribute('aria-controls',nav.id);
 const closeMenu=({restoreFocus=false}={})=>{
  nav.classList.remove('open');
  button.setAttribute('aria-expanded','false');
  button.setAttribute('aria-label','Open navigation');
  button.textContent='☰';
  if(restoreFocus)button.focus();
 };
 const openMenu=()=>{
  nav.classList.add('open');
  button.setAttribute('aria-expanded','true');
  button.setAttribute('aria-label','Close navigation');
  button.textContent='×';
 };
 if(button.dataset.sharedNav!=='true'){
  button.dataset.sharedNav='true';
  button.addEventListener('click',()=>nav.classList.contains('open')?closeMenu():openMenu());
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>closeMenu()));
  document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&nav.classList.contains('open'))closeMenu({restoreFocus:true});
  });
  document.addEventListener('pointerdown',event=>{
   if(nav.classList.contains('open')&&!header.contains(event.target))closeMenu();
  });
  window.addEventListener('resize',()=>{
   if(window.matchMedia('(min-width: 761px)').matches)closeMenu();
  });
 }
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

/* Interactive, evidence-led model comparison on the homepage. */
(()=>{
 const init=()=>{
  const root=document.querySelector('.model-explorer');
  if(!root)return;
  const data={
   xgboost:{name:'XGBoost',value:'69.3',delta:'+49.3 pp',copy:'The top-ranked 20% of customers accounted for 69.3% of observed revenue in the holdout period.'},
   rf:{name:'Random Forest',value:'69.1',delta:'+49.1 pp',copy:'A near-identical result to XGBoost: the top-ranked fifth accounted for 69.1% of holdout revenue.'},
   bgnbd:{name:'BG/NBD + Gamma-Gamma',value:'68.4',delta:'+48.4 pp',copy:'The probabilistic customer-value approach captured 68.4% of holdout revenue in its top-ranked fifth.'},
   rfm:{name:'Naive RFM',value:'67.9',delta:'+47.9 pp',copy:'A simpler recency, frequency and monetary-value heuristic captured 67.9% of holdout revenue.'},
   linear:{name:'Linear Regression',value:'65.4',delta:'+45.4 pp',copy:'The linear baseline still concentrated 65.4% of holdout revenue in the top-ranked fifth.'}
  };
  const buttons=root.querySelectorAll('.model-row');
  const value=root.querySelector('#model-value'),name=root.querySelector('#model-name'),copy=root.querySelector('#model-copy'),delta=root.querySelector('#model-delta');
  buttons.forEach(button=>button.addEventListener('click',()=>{
   const item=data[button.dataset.model];if(!item)return;
   buttons.forEach(row=>{const active=row===button;row.classList.toggle('is-selected',active);row.setAttribute('aria-pressed',String(active));});
   value.innerHTML=item.value+'<span>%</span>';name.textContent=item.name;copy.textContent=item.copy;delta.textContent=item.delta;
  }));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Trigger the homepage signal-flow animation once, when it enters view. */
(()=> {
 const init=()=>{
  const story=document.querySelector('.signal-story');
  if(!story)return;
  const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||!('IntersectionObserver' in window)){story.classList.add('is-active');return;}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    story.classList.add('is-active');
    observer.disconnect();
   }
  },{threshold:.22});
  observer.observe(story);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Small, performance-conscious motion details shared across pages. */
(()=>{
 const init=()=>{
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  let queued=false;
  const update=()=>{
   const root=document.documentElement;
   const max=root.scrollHeight-window.innerHeight;
   root.style.setProperty('--page-progress',max>0?String(Math.min(1,Math.max(0,window.scrollY/max))):'0');
   queued=false;
  };
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
  update();
  const opportunity=document.querySelector('.opportunity-preview');
  if(opportunity){
   const controls=document.querySelectorAll('.finder-option');
   controls.forEach(control=>control.addEventListener('click',()=>{
    opportunity.classList.remove('is-updating');
    void opportunity.offsetWidth;
    opportunity.classList.add('is-updating');
   }));
  }
  const model=document.querySelector('.model-explorer');
  if(model){
   const panel=model.querySelector('.model-explorer-panel');
   model.querySelectorAll('.model-row').forEach(control=>control.addEventListener('click',()=>{
    if(!panel)return;
    panel.classList.remove('is-updating');void panel.offsetWidth;panel.classList.add('is-updating');
   }));
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Reveal chart bars only when their own visual enters the viewport. */
(()=>{
 const init=()=>{
  const selector='.decision-proof-track i,.model-bar i,.visual-track i,.track .fill,.bar-track i,.progress-fill,.viz-bar,.viz-fill,.visual-bars i,.portfolio-bars i b';
  const bars=[...document.querySelectorAll(selector)];
  if(!bars.length)return;
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){bars.forEach(bar=>bar.classList.add('bar-motion-visible'));return;}
  document.body.classList.add('chart-motion-ready');
  if(!('IntersectionObserver' in window)){bars.forEach(bar=>bar.classList.add('bar-motion-visible'));return;}
  const groups=new Map();
  bars.forEach(bar=>{const track=bar.parentElement||bar;if(!groups.has(track))groups.set(track,[]);groups.get(track).push(bar)});
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){(groups.get(entry.target)||[]).forEach(bar=>bar.classList.add('bar-motion-visible'));observer.unobserve(entry.target);}
   });
  },{threshold:.18,rootMargin:'0px 0px -28px 0px'});
  groups.forEach((items,track)=>observer.observe(track));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Bring non-bar chart artwork into view with the same restrained timing. */
(()=>{
 const init=()=>{
  const selector='.chart img,.case-visual img,.study-visual,.diagnosis-visual,.model-chart,.opportunity-preview';
  const visuals=[...document.querySelectorAll(selector)];if(!visuals.length)return;
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){visuals.forEach(el=>el.classList.add('visual-motion-visible'));return;}
  document.body.classList.add('visual-motion-ready');
  if(!('IntersectionObserver' in window)){visuals.forEach(el=>el.classList.add('visual-motion-visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visual-motion-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -24px 0px'});
  visuals.forEach(el=>observer.observe(el));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Reveal the homepage investigation as a composed, one-time sequence. */
(()=>{
 const init=()=>{
  const story=document.querySelector('.diagnostic-story');
  if(!story)return;
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){story.classList.add('is-in-view');return;}
  document.body.classList.add('diagnostic-motion-ready');
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){story.classList.add('is-in-view');observer.disconnect();}
   });
  },{threshold:.16,rootMargin:'0px 0px -35px 0px'});
  observer.observe(story);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Homepage portfolio selector: four evidence-led study previews. */
(()=>{
 const init=()=>{
  const root=document.querySelector('#portfolio-selector');if(!root)return;
  const studies={
   value:{name:"CDNOW · CUSTOMER VALUE",metric:"69.3%",detail:"Observed holdout revenue captured by the top-ranked 20% of customers.",href:"case-studies/cdnow/"},
   retention:{name:"ZEPHYR RETAIL · CUSTOMER RETENTION",metric:"45.5%",detail:"Churn labels found within the top 10% of risk scores in a fictionalised portfolio scenario.",href:"case-studies/zephyr/"},
   demand:{name:"STOCKSENSE · DEMAND PLANNING",metric:"−38.5%",detail:"Estimated stockout lost-sales value versus baseline in a public-data simulation.",href:"case-studies/stocksense/"},
   forecast:{name:"ROSSMANN · SALES FORECASTING",metric:"13.2%",detail:"XGBoost forecast error (RMSPE) on public Rossmann data.",href:"case-studies/rossmann/"}
  };
  const buttons=[...root.querySelectorAll('[data-portfolio]')];
  const count=root.querySelector('#portfolio-count'),name=root.querySelector('#portfolio-study-name');
  const metric=root.querySelector('#portfolio-study-result'),detail=root.querySelector('#portfolio-study-detail');
  const link=root.querySelector('#portfolio-study-link'),panel=root.querySelector('.portfolio-selection');
  const select=key=>{
   const item=studies[key];if(!item)return;
   buttons.forEach((button,index)=>{
    const active=button.dataset.portfolio===key;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
    if(active)count.innerHTML=String(index+1).padStart(2,'0')+'<span> / 04</span>';
   });
   name.textContent=item.name;metric.textContent=item.metric;detail.textContent=item.detail;link.href=item.href;
   if(!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
    panel.classList.remove('is-changing');void panel.offsetWidth;panel.classList.add('is-changing');
   }
  };
  buttons.forEach(button=>button.addEventListener('click',()=>select(button.dataset.portfolio)));
  select('value');
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Stagger the four homepage case studies into view, without delaying content. */
(()=>{
 const init=()=>{
  const section=document.querySelector('#evidence.home-portfolio');if(!section)return;
  const targets=[section.querySelector('.portfolio-heading'),...section.querySelectorAll('.portfolio-card'),section.querySelector('.portfolio-footer')].filter(Boolean);
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('portfolio-visible'));return;}
  targets.forEach((el,index)=>{
   el.setAttribute('data-portfolio-reveal','');
   if(el.classList.contains('portfolio-card'))el.style.setProperty('--portfolio-delay',(index*105)+'ms');
  });
  document.body.classList.add('motion-ready');
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('portfolio-visible');observer.unobserve(entry.target);}
   });
  },{threshold:.14,rootMargin:'0px 0px -38px 0px'});
  targets.forEach(el=>observer.observe(el));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
