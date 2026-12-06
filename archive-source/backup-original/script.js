(()=>{
document.documentElement.classList.add("js");
const heroVideo=document.querySelector(".hero-data-video");
if(heroVideo&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 if("IntersectionObserver"in window){
  const heroVideoObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    heroVideo.play().catch(()=>{});
    heroVideoObserver.disconnect();
   }
  },{rootMargin:"150px 0px"});
  heroVideoObserver.observe(heroVideo);
 }else{
  heroVideo.play().catch(()=>{});
 }
}
const btn=document.querySelector(".menu"),nav=document.querySelector("#primary-nav");
function setMenu(open,{restoreFocus=false}={}){
 if(!btn||!nav)return;
 btn.setAttribute("aria-expanded",String(open));
 btn.setAttribute("aria-label",open?"Close navigation":"Open navigation");
 btn.textContent=open?"×":"☰";
 nav.classList.toggle("open",open);
 if(restoreFocus)btn.focus();
}
btn?.addEventListener("click",()=>{
 const open=btn.getAttribute("aria-expanded")!=="true";
 setMenu(open);
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&btn?.getAttribute("aria-expanded")==="true")setMenu(false,{restoreFocus:true});
});
document.addEventListener("click",event=>{
 if(btn?.getAttribute("aria-expanded")==="true"&&!nav?.contains(event.target)&&!btn.contains(event.target))setMenu(false);
});
const desktopNav=window.matchMedia("(min-width: 1001px)");
desktopNav.addEventListener?.("change",event=>{if(event.matches)setMenu(false)});
const categoryButtons=[...document.querySelectorAll("[data-filter]")],techButtons=[...document.querySelectorAll("[data-skill]")],cards=[...document.querySelectorAll(".project[data-category]")];
let category="all",technology="";
const status=document.querySelector(".filter-status");
function applyFilters(){let count=0;cards.forEach(card=>{const categoryMatch=category==="all"||card.dataset.category===category;const techs=(card.dataset.tech||"").split(/\s+/);const techMatch=!technology||techs.includes(technology);const show=categoryMatch&&techMatch;card.hidden=!show;if(show)count++});if(status)status.textContent=count+" project"+(count===1?"":"s")+" shown";}
categoryButtons.forEach(button=>button.addEventListener("click",()=>{category=button.dataset.filter;categoryButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters()}));
function chooseTechnology(value){technology=value;techButtons.forEach(item=>{const active=item.dataset.skill===value;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters();document.querySelector("#case-studies")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});}
techButtons.forEach(button=>button.addEventListener("click",()=>chooseTechnology(technology===button.dataset.skill?"":button.dataset.skill)));
document.querySelectorAll("[data-skill-link]").forEach(link=>link.addEventListener("click",()=>chooseTechnology(link.dataset.skillLink)));
const els=[...document.querySelectorAll(".reveal")];const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver"in window&&!reduced){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});els.forEach(el=>observer.observe(el));document.querySelectorAll(".projects .project,.method-grid .method-card,.services-grid .service-card,.workflow-steps>div").forEach((el,i)=>el.style.setProperty("--reveal-delay",Math.min(i%6,5)*75+"ms"));}else els.forEach(el=>el.classList.add("visible"));

const labData={
 forecast:{kicker:"RETAIL FORECASTING · XGBOOST",title:"Model performance and feature contribution",description:"Chronological holdout evaluation and feature-importance outputs from the Rossmann sales forecasting repository.",metric:"R² 0.926",detail:"100-store reproducible subset · 42-day holdout",one:"https://raw.githubusercontent.com/NurMithu/sales-forecasting-rossmann/main/outputs/model_comparison.png",alt1:"Rossmann forecasting model comparison chart",cap1:"Model comparison · repository output",two:"https://raw.githubusercontent.com/NurMithu/sales-forecasting-rossmann/main/outputs/feature_importance.png",alt2:"Rossmann forecasting feature importance chart",cap2:"Feature importance · repository output",case:"projects/retail-sales-forecasting/",source:"https://github.com/NurMithu/sales-forecasting-rossmann",demo:"https://sales-forecasting-rossmann-2vkhappr8sgdidmbvkorvl.streamlit.app/"},
 sentiment:{kicker:"NLP · CUSTOMER FEEDBACK",title:"Class distribution and model comparison",description:"Repository-generated sentiment analysis outputs showing class distribution and model comparison for the six-airline Twitter feedback dataset.",metric:"0.713 macro F1",detail:"Three-class classification · Logistic Regression",one:"https://raw.githubusercontent.com/NurMithu/sentiment-analysis/main/outputs/sentiment_distribution.png",alt1:"Customer sentiment class distribution",cap1:"Sentiment class distribution",two:"https://raw.githubusercontent.com/NurMithu/sentiment-analysis/main/outputs/model_comparison.png",alt2:"Sentiment model comparison chart",cap2:"Model comparison · repository output",case:"projects/customer-sentiment/",source:"https://github.com/NurMithu/sentiment-analysis",demo:"https://sentiment-analysis-ytcvdn7yhftrexed7yoczj.streamlit.app/"},
 fraud:{kicker:"FINANCIAL RISK · IMBALANCED CLASSIFICATION",title:"Rare-event detection and model explainability",description:"Validation-led model selection, an untouched test evaluation and SHAP analysis for a highly imbalanced transaction sample. The sample was enriched for fraud, so these metrics are not production-rate estimates.",metric:"0.833 test PR-AUC",detail:"50,000-row enriched sample · class-weighted Logistic Regression",one:"https://raw.githubusercontent.com/NurMithu/fraud-detection/main/outputs/pr_curves.png",alt1:"Validation precision-recall curves comparing supervised fraud detection models",cap1:"Validation precision-recall curves · model selection",two:"https://raw.githubusercontent.com/NurMithu/fraud-detection/main/outputs/shap_summary.png",alt2:"SHAP summary plot for the selected fraud detection model",cap2:"SHAP feature contributions · held-out test sample",case:"projects/fraud-detection/",source:"https://github.com/NurMithu/fraud-detection",demo:"https://fraud-detection-ywooiuryujcxw7q2ss5hsy.streamlit.app/"}
};


const studioPlans={
forecast:{title:"Sales forecast reliability pilot",summary:"Establish a time-based baseline, compare forecast errors across selected stores and review where performance varies by product and period.",data:"Daily store and SKU sales, calendar, promotions, prices, stock availability and store identifiers.",kpis:"WAPE or RMSPE, forecast bias, performance by store and SKU, and stockout context.",validation:"Use chronological holdout periods. Compare with a simple baseline and avoid using future information during training.",next:"Review data completeness and establish a baseline before deciding whether a controlled pilot is justified."},
availability:{title:"Stock availability pilot",summary:"Identify recurring stockout patterns and assess whether forecast and replenishment signals could help prioritise review.",data:"Daily SKU sales, on-hand inventory, stockout flags, replenishment dates, lead times and store identifiers.",kpis:"Stockout frequency, estimated lost-sales proxy, service level, forecast error and replenishment exceptions.",validation:"Separate observed stockouts from low demand. Backtest by SKU and store and document assumptions used to estimate lost sales.",next:"Validate inventory records and stockout definitions with the operations team before estimating any opportunity."},
excess:{title:"Excess inventory review",summary:"Find products with persistent inventory relative to observed demand and examine the balance between availability and holding risk.",data:"SKU-level inventory snapshots, sales history, purchase orders, lead times, returns and product lifecycle information.",kpis:"Days of supply, ageing inventory, inventory turns, service level and excess-stock value using an agreed cost basis.",validation:"Use historical snapshots and consistent cost assumptions. Check seasonal and discontinued products separately.",next:"Agree an excess-stock definition and validate product lifecycle and supplier constraints before recommending policy changes."},
promotion:{title:"Promotion demand analysis",summary:"Assess how sales patterns differ around promotions and whether uplift estimates can support better planning.",data:"Daily SKU sales, promotion calendars, regular and promotional prices, store attributes, availability and holiday indicators.",kpis:"Incremental sales versus baseline, uplift by product and store, margin impact and forecast error during promotions.",validation:"Use comparable non-promotion periods or a defensible control design. Account for stockouts, seasonality and overlapping campaigns.",next:"Check promotion metadata and margin data quality before interpreting uplift as incremental demand."}
};
const studioObjective=document.getElementById("studio-objective");
const studioScope=document.getElementById("studio-scope");
const studioHorizon=document.getElementById("studio-horizon");
const studioGenerate=document.getElementById("studio-generate");
function buildStudioPlan(){
 const plan=studioPlans[studioObjective.value];if(!plan)return;
 const scope=studioScope.options[studioScope.selectedIndex].text;
 const horizon=studioHorizon.value;
 document.getElementById("studio-plan-title").textContent=plan.title;
 document.getElementById("studio-plan-summary").textContent=plan.summary;
 document.getElementById("studio-data").textContent=plan.data;
 document.getElementById("studio-kpis").textContent=plan.kpis;
 document.getElementById("studio-validation").textContent=plan.validation;
 document.getElementById("studio-next").textContent=plan.next+" Suggested scope: "+scope+". Planning horizon: "+horizon+" days.";
}
if(studioGenerate)studioGenerate.addEventListener("click",buildStudioPlan);
const challengeData={
retention:{label:"CUSTOMER INTELLIGENCE",question:"Which customers may need retention attention, and how does customer value differ?",approach:"Combine churn-risk classification with customer value analysis. Review the precision-recall trade-off and use the results to prioritise further investigation, not to automate customer decisions.",metric:"ROC AUC 0.789",caveat:"Recall 0.61 and precision 0.11. The low precision means flagged customers require further review; this is not an automatic decision tool.",decision:"Where to investigate retention friction and which customer groups may merit closer analysis.",case:"projects/customer-churn-clv/",source:"https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis"},
demand:{label:"RETAIL DEMAND FORECASTING",question:"How might sales change over time, and how reliable are store-level forecasts?",approach:"Use time-aware validation, historical sales patterns, promotion features and model comparison. Keep the chronological holdout separate from model training to reduce leakage.",metric:"R² 0.926",caveat:"100-store evaluation subset · chronological 42-day holdout · RMSPE 13.19%. This is an offline project result, not a guarantee of future accuracy.",decision:"How to use forecast estimates as one input to replenishment, staffing and sales planning.",case:"projects/retail-sales-forecasting/",source:"https://github.com/NurMithu/sales-forecasting-rossmann"},
inventory:{label:"INVENTORY & REPLENISHMENT",question:"Which products may need closer stock attention as demand changes?",approach:"Compare SKU-level demand forecasts with actual outcomes in historical backtests, then examine the trade-off between lost sales and excess inventory under simulated replenishment rules.",metric:"38.5% lower lost sales",caveat:"Simulated reduction across 30 SKU-window backtests. The result has an excess-stock trade-off and is not a measured operational business outcome.",decision:"Which SKUs and replenishment assumptions deserve further review before inventory policy changes.",case:"projects/stocksense-demand-planning/",source:"https://github.com/NurMithu/stocksense"},
feedback:{label:"CUSTOMER VOICE & NLP",question:"What recurring themes appear in customer feedback, and how is sentiment distributed?",approach:"Classify feedback into sentiment categories, compare the model with a baseline and inspect recurring negative themes. Review class-level performance rather than relying on accuracy alone.",metric:"Macro F1 0.713",caveat:"Three-class sentiment classification project. Macro F1 summarises performance across classes; it does not establish the cause of customer dissatisfaction.",decision:"Which feedback themes may warrant product, service or support-team investigation.",case:"projects/customer-sentiment/",source:"https://github.com/NurMithu/sentiment-analysis"},
risk:{label:"FINANCIAL RISK ANALYTICS",question:"How can rare potentially fraudulent transactions be prioritised for review?",approach:"Compare imbalanced classification methods using validation data, freeze the selected threshold and evaluate once on an untouched test set. Use SHAP to inspect model attributions.",metric:"PR-AUC 0.833",caveat:"50,000-record enriched sample. Fraud prevalence is higher than in the original dataset, so the metric is not a production fraud-rate estimate.",decision:"How to evaluate a screening approach and understand false-positive versus false-negative trade-offs.",case:"projects/fraud-detection/",source:"https://github.com/NurMithu/fraud-detection"}
};
const challengeButtons=[...document.querySelectorAll("[data-challenge]")];
function activateChallenge(button){
 const data=challengeData[button.dataset.challenge];if(!data)return;
 challengeButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
 document.getElementById("challenge-label").textContent=data.label;
 document.getElementById("challenge-question").textContent=data.question;
 document.getElementById("challenge-approach").textContent=data.approach;
 document.getElementById("challenge-metric").textContent=data.metric;
 document.getElementById("challenge-caveat").textContent=data.caveat;
 document.getElementById("challenge-decision-text").textContent=data.decision;
 document.getElementById("challenge-case").href=data.case;
 document.getElementById("challenge-source").href=data.source;
}
challengeButtons.forEach(button=>button.addEventListener("click",()=>activateChallenge(button)));
const labTabs=[...document.querySelectorAll('[role="tab"][data-lab]')];
function activateLabTab(button,{focus=false}={}){
 const d=labData[button.dataset.lab];if(!d)return;
 labTabs.forEach(tab=>{
  const active=tab===button;
  tab.classList.toggle("active",active);
  tab.setAttribute("aria-selected",String(active));
  tab.tabIndex=active?0:-1;
 });
 const panel=document.getElementById("lab-panel");
 if(panel)panel.setAttribute("aria-labelledby",button.id);
 document.getElementById("lab-kicker").textContent=d.kicker;
 document.getElementById("lab-title").textContent=d.title;
 document.getElementById("lab-description").textContent=d.description;
 document.getElementById("lab-metric").innerHTML=d.metric+" <small>"+d.detail+"</small>";
 const one=document.getElementById("lab-image-one"),two=document.getElementById("lab-image-two");
 one.src=d.one;one.alt=d.alt1;two.src=d.two;two.alt=d.alt2;
 document.getElementById("lab-caption-one").textContent=d.cap1;
 document.getElementById("lab-caption-two").textContent=d.cap2;
 document.getElementById("lab-case").href=d.case;
 document.getElementById("lab-source").href=d.source;
 const demo=document.getElementById("lab-demo");demo.href=d.demo;demo.hidden=!d.demo;
 if(focus)button.focus();
}
labTabs.forEach((button,index)=>button.addEventListener("click",()=>activateLabTab(button)));
document.querySelector('[role="tablist"]')?.addEventListener("keydown",event=>{
 if(!["ArrowRight","ArrowLeft","Home","End"].includes(event.key))return;
 event.preventDefault();
 const current=labTabs.indexOf(document.activeElement);
 if(current<0)return;
 let next=current;
 if(event.key==="ArrowRight")next=(current+1)%labTabs.length;
 if(event.key==="ArrowLeft")next=(current-1+labTabs.length)%labTabs.length;
 if(event.key==="Home")next=0;
 if(event.key==="End")next=labTabs.length-1;
 activateLabTab(labTabs[next],{focus:true});
});

const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
applyFilters();


const churnInputs=[["Age","churn-age",0.126289],["Income","churn-income",0.206001],["Subscription tenure","churn-tenure",-0.150841],["Service calls","churn-calls",1.011508],["Satisfaction","churn-rating",-0.685472]];
const churnSelects=[["Gender","churn-gender"],["Region","churn-region"],["Payment method","churn-payment"]];
const churnOdds=document.getElementById("churn-odds"),churnCopy=document.getElementById("churn-odds-copy"),churnList=document.getElementById("churn-contributions");
function updateChurnExplorer(){
 if(!churnOdds||!churnList)return;
 const contributions=[];
 churnInputs.forEach(([name,id,coef])=>{const input=document.getElementById(id);if(!input)return;const z=Number(input.value);const value=z*coef;const out=document.getElementById(id+"-value");if(out)out.textContent=(z>0?"+":"")+z.toFixed(1)+" SD";contributions.push([name,value]);});
 churnSelects.forEach(([name,id])=>{const el=document.getElementById(id);if(el)contributions.push([name,Number(el.value)]);});
 const total=contributions.reduce((sum,item)=>sum+item[1],0);
 const multiplier=Math.exp(Math.max(-20,Math.min(20,total)));
 churnOdds.innerHTML=multiplier.toFixed(2)+"<span>×</span>";
 const pct=(multiplier-1)*100;
 churnCopy.textContent=multiplier>=1?"Relative churn odds are "+multiplier.toFixed(2)+"× the reference profile ("+pct.toFixed(0)+"% higher).":"Relative churn odds are "+multiplier.toFixed(2)+"× the reference profile ("+Math.abs(pct).toFixed(0)+"% lower).";
 const active=contributions.filter(item=>Math.abs(item[1])>0.00001);
 const risk=active.filter(item=>item[1]>0).sort((a,b)=>b[1]-a[1])[0];
 const protective=active.filter(item=>item[1]<0).sort((a,b)=>a[1]-b[1])[0];
 const riskNode=document.getElementById("churn-risk-driver"),protectiveNode=document.getElementById("churn-protective-driver");
 if(riskNode)riskNode.textContent=risk?risk[0]+" · +"+risk[1].toFixed(3):"No positive contribution";
 if(protectiveNode)protectiveNode.textContent=protective?protective[0]+" · "+protective[1].toFixed(3):"No negative contribution";
 churnList.innerHTML="";
 const maxAbs=Math.max(0.00001,...active.map(item=>Math.abs(item[1])));
 active.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([name,value])=>{
  const row=document.createElement("div");row.className="contribution-row";
  const label=document.createElement("span");label.textContent=name;
  const amount=document.createElement("b");amount.className=value>0?"positive":"negative";amount.textContent=(value>0?"+":"")+value.toFixed(3);
  const track=document.createElement("div");track.className="contribution-track";
  track.setAttribute("role","meter");track.setAttribute("aria-label",name+" relative log-odds contribution");
  track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
  const fill=document.createElement("i");fill.className="contribution-fill "+(value>0?"risk-up":"protective");
  const magnitude=Math.round(Math.abs(value)/maxAbs*100);fill.style.width=magnitude+"%";
  track.setAttribute("aria-valuenow",String(magnitude));track.append(fill);
  row.append(label,amount,track);churnList.append(row);
 });
 if(!churnList.children.length){const p=document.createElement("p");p.textContent="Reference profile: all standardized numeric features are at the training average, with baseline categories.";p.style.cssText="font-size:11px;color:#77847a";churnList.append(p);}
}
[...churnInputs.map(x=>x[1]),...churnSelects.map(x=>x[1])].forEach(id=>document.getElementById(id)?.addEventListener("input",updateChurnExplorer));
document.getElementById("churn-reset")?.addEventListener("click",()=>{churnInputs.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.value="0";});churnSelects.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.selectedIndex=0;});updateChurnExplorer();});
document.querySelectorAll("[data-churn-preset]").forEach(button=>button.addEventListener("click",()=>{
 const preset=button.dataset.churnPreset;
 const values=preset==="service-friction"?{"churn-age":0,"churn-income":0,"churn-tenure":-0.75,"churn-calls":1.5,"churn-rating":-1}:{"churn-age":0,"churn-income":0,"churn-tenure":1,"churn-calls":-1,"churn-rating":1};
 Object.entries(values).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.value=String(value);});
 churnSelects.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.selectedIndex=0;});
 updateChurnExplorer();
}));
updateChurnExplorer();


})();

// Keep the primary navigation in sync with the section currently in view.
(()=>{
  const nav=document.querySelector("#primary-nav");
  if(!nav)return;
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const sections=links.map(link=>({link,section:document.querySelector(link.getAttribute("href"))})).filter(item=>item.section);
  if(!("IntersectionObserver" in window)||!sections.length)return;
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(!visible.length)return;
    const current=sections.find(item=>item.section===visible[0].target);
    if(!current)return;
    links.forEach(link=>{
      const active=link===current.link;
      link.classList.toggle("is-active",active);
      if(active)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  },{rootMargin:"-18% 0px -68% 0px",threshold:[0,.15,.35,.6]});
  sections.forEach(item=>observer.observe(item.section));
})();

// Graceful image fallback: keep project cards composed if a repository-hosted
// chart is temporarily unavailable, and restore it automatically if it loads.
document.addEventListener("error",event=>{
  const img=event.target;
  if(!(img instanceof HTMLImageElement))return;
  img.hidden=true;
  img.parentElement?.classList.add("image-unavailable");
},true);
document.addEventListener("load",event=>{
  const img=event.target;
  if(!(img instanceof HTMLImageElement))return;
  img.hidden=false;
  img.parentElement?.classList.remove("image-unavailable");
},true);

// Respect reduced-motion preferences and avoid running the decorative hero
// video while it is outside the viewport or the page is in the background.
(()=>{
  const video=document.querySelector(".hero-data-video");
  if(!video)return;
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
  let shouldResume=false;
  const pauseVideo=()=>{if(!video.paused)shouldResume=true;video.pause();};
  const syncMotionPreference=()=>{
    if(reduceMotion.matches){
      video.pause();
      video.removeAttribute("autoplay");
    }else{
      video.setAttribute("autoplay","");
      if(document.visibilityState==="visible"&&video.getBoundingClientRect().bottom>0&&video.getBoundingClientRect().top<window.innerHeight){
        const attempt=video.play();
        if(attempt&&typeof attempt.catch==="function")attempt.catch(()=>{});
      }
    }
  };
  reduceMotion.addEventListener?.("change",syncMotionPreference);
  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState==="hidden")pauseVideo();
    else if(shouldResume&&!reduceMotion.matches){
      shouldResume=false;
      const attempt=video.play();
      if(attempt&&typeof attempt.catch==="function")attempt.catch(()=>{});
    }
  });
  if("IntersectionObserver"in window){
    const observer=new IntersectionObserver(entries=>{
      const entry=entries[0];
      if(!entry)return;
      if(!entry.isIntersecting)pauseVideo();
      else if(shouldResume&&!reduceMotion.matches&&document.visibilityState==="visible"){
        shouldResume=false;
        const attempt=video.play();
        if(attempt&&typeof attempt.catch==="function")attempt.catch(()=>{});
      }
    },{threshold:0.1});
    observer.observe(video);
  }
  syncMotionPreference();
})();

