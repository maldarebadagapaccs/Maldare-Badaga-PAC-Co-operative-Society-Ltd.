'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const page = $('#page'), modal = $('dialog');
function preference(key,value) {
  try {
    if(value === undefined) return localStorage.getItem('mb-' + key);
    localStorage.setItem('mb-' + key,value);
  } catch { /* The site works with browser storage disabled. */ }
}
let kn = preference('language') !== 'en';
let size = Number(preference('size')) || 0;
let currentSlide = 0, category = 'loans', expanded = false;
const t = (en,kannada) => kn ? kannada : en;
const label = key => t(...names[key]);
const asset = name => window.siteImages?.[name] || 'assets/'+name;
function icon(name,w=20){
  if(typeof icons==='undefined'){
    const symbol={Search:'⌕',Menu:'☰',X:'×',ArrowRight:'→',ArrowLeft:'←',ArrowUp:'↑',ChevronDown:'⌄',ChevronRight:'›',ArrowUpRight:'↗'}[name];
    return symbol ? `<span aria-hidden="true" style="font-size:${w}px">${symbol}</span>` : '';
  }
  return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}
const phone = '+91 94833 93842';
const action = (key,title=label(key),cls='') => `<button class="${cls}" data-go="${key}">${title}</button>`;
const iconBtn = (key,symbol,title) => `<button class="icon-btn" data-go="${key}" aria-label="${title}" title="${title}">${icon(symbol,22)}</button>`;
const call = (text,cls='') => `<a href="tel:+919483393842" class="${cls}">${icon('Phone',18)}${text}</a>`;
const external = (url,text,cls='') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const itemName = item => t(item[1],item[2]);
const logo = () => `<a class="brand" href="#home"><img width="58" height="58" src="${asset('emblem.svg')}" alt=""><span>${label('society')}<small>${label('sub')}</small></span></a>`;
const eyebrow = text => `<div class="eyebrow">${text}</div>`;
const productKey = (type,i) => type+'-'+i;
function dropdown(type,links) {
  return `<div class="dropdown"><button class="navlink" aria-expanded="false" aria-controls="menu-${type}">${label(type)} ${icon('ChevronDown',15)}</button>
    <div class="pop" id="menu-${type}" hidden>${links.map(([key,text])=>action(key,text)).join('')}</div></div>`;
}
function header(){
  return `<a class="skip" href="#main">${t('Skip to content','ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ')}</a>
    <header>
    <div class="utility">
      <div class="wrap row">
        <div class="row info">${action('visit',icon('MapPin',15)+label('place'))}<i></i>${call(phone)}</div>
        <div class="row prefs">
          <div class="row sizes">
            ${['A−','A','A+'].map((s,i)=>`<button data-size="${i-1}" title="${t(['Smaller text','Standard text','Larger text'][i],['ಸಣ್ಣ ಅಕ್ಷರ','ಸಾಮಾನ್ಯ ಅಕ್ಷರ','ದೊಡ್ಡ ಅಕ್ಷರ'][i])}" aria-pressed="${size===i-1}">${s}</button>`).join('')}
          </div><i></i>
          ${icon('Globe',19)}
          <div class="languages" role="group" aria-label="${t('Choose language','ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ')}">
            <button lang="en" data-lang="en" aria-pressed="${!kn}">English</button>
            <button lang="kn" data-lang="kn" aria-pressed="${kn}">ಕನ್ನಡ</button>
          </div>
        </div>
      </div>
    </div>
      <div class="wrap row">
        ${logo()}
        <nav id="nav" aria-label="${t('Main navigation','ಮುಖ್ಯ ಮೆನು')}">
          <a class="navlink" href="#home">${label('home')}</a>
          <a class="navlink" href="#about">${label('about')}</a>
          ${['loans','deposits'].map(type=>dropdown(type,[[type,t('All '+label(type),'ಎಲ್ಲಾ '+label(type))],...catalogue[type].slice(0,4).map((p,i)=>[productKey(type,i),itemName(p)]),[type==='loans'?'emi':'fd']])).join('')}
          ${dropdown('services',[['farm'],['member'],['team'],['faq'],['visit']])}
          <a class="navlink mobile" href="#contact">${label('contact')}</a>
        </nav>
        <div class="row navtools">
          ${iconBtn('search','Search',label('search'))}
          <a class="btn green" href="#contact">${label('contact')}${icon('ArrowUpRight',18)}</a>
          <button class="mobile icon-btn" id="navToggle" aria-controls="nav" aria-expanded="false" aria-label="${t('Menu','ಮೆನು')}">${icon('Menu',25)}</button>
        </div>
      </div>
    </header>`;
}
function slideText(){
  const slide=slides[currentSlide];
  return `${eyebrow(t(...slide.tag))}
    <h1>${t(...slide.first)} <em>${t(...slide.second)}</em></h1>
    <p>${t(...slide.body)}</p>
    <div class="row buttons">${slide.links.map(([key,en,ka],i)=>action(key,t(en,ka)+(i?'':icon('ArrowRight',19)),i?'btn ghost':'btn gold')).join('')}</div>`;
}
function hero(){
  const descriptions=[t('Maldare branch exterior','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಕಟ್ಟಡ'),t('Robusta coffee cherries in Kodagu','ಕೊಡಗಿನ ರೊಬಸ್ಟಾ ಕಾಫಿ ಹಣ್ಣುಗಳು'),t('Fields in Balamuri, Kodagu','ಕೊಡಗಿನ ಬಲಮುರಿಯ ಗದ್ದೆಗಳು')];
  return `<section class="hero" aria-label="${t('Highlights','ಮುಖ್ಯಾಂಶಗಳು')}">
    ${slides.map((s,i)=>`<img alt="${descriptions[i]}" aria-hidden="${i!==currentSlide}" src="${asset(s.image)}" class="scene ${i===currentSlide?'shown':''}" fetchpriority="${i?'low':'high'}">`).join('')}
    <div class="wrap">
      <div id="slideText" aria-live="polite" aria-atomic="true">${slideText()}</div>
      <div class="row controls">
        <div class="row dots">${slides.map((s,i)=>`<button data-slide="${i}" aria-label="${t(...s.tag)}" aria-pressed="${i===currentSlide}"></button>`).join('')}</div>
        <div class="row arrows">${iconBtn('prev','ArrowLeft',t('Previous slide','ಹಿಂದಿನ ಚಿತ್ರ'))}${iconBtn('next','ArrowRight',t('Next slide','ಮುಂದಿನ ಚಿತ್ರ'))}</div>
      </div>
    </div>
  </section>
  <div class="wrap quick">
    ${quickLinks.map(([key,symbol,en,ka])=>action(key,`<span class="bubble">${icon(symbol,27)}</span><span>${label(key)}<small>${t(en,ka)}</small></span>${icon('ChevronRight',17)}`)).join('')}
  </div>`;
}
function serviceSection(){
  return `<section id="services" class="wrap section">
    <div class="section-head row"><div>${eyebrow(t('Our services','ನಮ್ಮ ಸೇವೆಗಳು'))}<h2>${t('How can we help you?','ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?')}</h2></div>
    <div class="filters row">${Object.keys(catalogue).map(key=>action(key,label(key))).join('')}</div></div>
    <div id="products"></div>
  </section>`;
}
function products(){
  updateNav();
  all('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.go===category));
  const list = catalogue[category];
  $('#products').innerHTML=`<div class="product-grid">${list.slice(0,expanded?list.length:6).map((p,i)=>action(productKey(category,i),`${icon(p[0],28)}<span>${itemName(p)}</span>${icon('ArrowUpRight',19)}`)).join('')}</div>
    ${list.length>6?action('more',(expanded?t('Show fewer loans','ಕಡಿಮೆ ತೋರಿಸಿ'):t('View all loans','ಎಲ್ಲಾ ಸಾಲಗಳನ್ನು ನೋಡಿ'))+icon('ChevronDown',17),'more '+(expanded?'up':'')):''}`;
}
function portraits(){
  const people=[
    ['subbaiah',t('C. A. Subbaiah','ಸಿ. ಎ. ಸುಬ್ಬಯ್ಯ'),t('President','ಅಧ್ಯಕ್ಷರು')],
    ['valsaraju',t('M. G. Valsaraju','ಎಂ. ಜಿ. ವಲ್ಸರಾಜು'),t('Chief Executive Officer','ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ')]
  ];
  return people.map(([src,name,role])=>`<figure><img src="${asset(src+'.jpg')}" loading="lazy" alt="${name}" width="112" height="140">
    <figcaption><strong>${name}</strong>${role}</figcaption></figure>`).join('');
}
function about(){
  return `<section id="about" class="pale">
    <div class="wrap section split">
      <div class="photo"><img loading="lazy" src="${asset('hills.webp')}" alt="${t('Areca palms and paddy fields in Balamuri, Kodagu','ಕೊಡಗಿನ ಬಲಮುರಿಯ ಅಡಿಕೆ ತೋಟ ಮತ್ತು ಗದ್ದೆ')}">
      <div class="date">${icon('Landmark',31)}<span>${t('Established','ಸ್ಥಾಪನೆ')}<strong>${t('27 November 1976','27 ನವೆಂಬರ್ 1976')}</strong></span></div></div>
      <div>${eyebrow(label('about'))}
        <h2>${t('A co-operative built by its members','ಸದಸ್ಯರು ಕಟ್ಟಿದ ಸಹಕಾರ ಸಂಘ')}</h2>
        <p>${t('Based in Maldare in Virajpet taluk, our society brings local savings and agricultural credit together. Members can borrow for the growing season, buy farm supplies and save for their families.','ವಿರಾಜಪೇಟೆ ತಾಲ್ಲೂಕಿನ ಮಾಲ್ದಾರೆಯಲ್ಲಿರುವ ನಮ್ಮ ಸಂಘವು ಸ್ಥಳೀಯ ಉಳಿತಾಯ ಮತ್ತು ಕೃಷಿ ಸಾಲದ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಸದಸ್ಯರು ಬೆಳೆ ಸಾಲ ಪಡೆಯಬಹುದು, ಕೃಷಿ ಸಾಮಗ್ರಿಗಳನ್ನು ಖರೀದಿಸಬಹುದು ಹಾಗೂ ಕುಟುಂಬಕ್ಕಾಗಿ ಉಳಿತಾಯ ಮಾಡಬಹುದು.')}</p>
        <div class="facts">${[['1,908','Members (2021–22)','ಸದಸ್ಯರು (2021–22)'],['₹92,62,970','Class A shares','ಎ ವರ್ಗದ ಪಾಲು'],['₹18,596','Class C shares','ಸಿ ವರ್ಗದ ಪಾಲು']].map(([n,en,ka])=>`<span><b>${n}</b>${t(en,ka)}</span>`).join('')}</div>
        <div class="row buttons">${action('member',label('member')+icon('ArrowRight',17),'btn green')}<a class="text-link" href="#leadership">${t('Our leadership','ನಮ್ಮ ನಾಯಕತ್ವ')}${icon('ChevronDown',17)}</a></div>
      </div>
      <div id="leadership">
        <div>${eyebrow(t('Society leadership','ಸಂಘದ ನಾಯಕತ್ವ'))}
          <p>${t('Roles as pictured in the','ಭಾವಚಿತ್ರ ಮತ್ತು ಹುದ್ದೆಗಳ ಮೂಲ')} ${external(profile,t('Search Coorg profile','ಸರ್ಚ್ ಕೂರ್ಗ್ ಪರಿಚಯ'))}.</p>
          ${action('team',label('team')+icon('ArrowRight',17),'text-link')}
        </div>
        ${portraits()}
      </div>
    </div>
  </section>`;
}
function faq(){
  return `<section class="wrap section split" id="faq">
    <div>${eyebrow(t('Member help','ಸದಸ್ಯರಿಗೆ ನೆರವು'))}<h2>${label('faq')}</h2>${call(phone,'text-link')}</div>
    <div>${questions.map(([en,ka,a,b])=>`<details><summary>${t(en,ka)}${icon('ChevronDown')}</summary><p>${t(a,b)}</p></details>`).join('')}</div>
  </section>`;
}
function contact(){
  return `<section class="pale" id="contact"><div class="wrap section split">
    <div>${eyebrow(label('contact'))}<h2>${t('Visit our Maldare branch','ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ')}</h2>
      <p class="address">${icon('MapPin',22)}<span>${label('full')}<br>${t('Maldare, Virajpet taluk, Kodagu district, Karnataka 571253','ಮಾಲ್ದಾರೆ, ವಿರಾಜಪೇಟೆ ತಾಲ್ಲೂಕು, ಕೊಡಗು ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ 571253')}</span></p>
      <p>${t('The map shows the Maldare area. Call for the exact entrance and opening hours before visiting.','ನಕ್ಷೆಯಲ್ಲಿ ಮಾಲ್ದಾರೆ ಪ್ರದೇಶವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಶಾಖೆಯ ನಿಖರ ಸ್ಥಳ ಮತ್ತು ಕೆಲಸದ ಸಮಯಕ್ಕಾಗಿ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಕರೆ ಮಾಡಿ.')}</p>
      <div class="row buttons">${call(phone,'btn green')}${external('https://www.google.com/maps/search/?api=1&query=Maldare%2C+Karnataka',t('Open in Maps','ನಕ್ಷೆ ತೆರೆಯಿರಿ')+icon('ArrowUpRight',18),'text-link')}</div>
    </div>
    <div class="map">${areaMap()}</div>
  </div></section>`;
}
function areaMap(){
  if(!navigator.onLine)return `<img class="offline" src="${asset('maldare.jpg')}" alt="${t('Maldare branch exterior','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಕಟ್ಟಡ')}">`;
  return `<iframe title="${t('Maldare area map','ಮಾಲ್ದಾರೆ ನಕ್ಷೆ')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Maldare%2C%20Karnataka&amp;z=15&amp;hl=${kn?'kn':'en'}&amp;output=embed" allowfullscreen></iframe>`;
}
for(const event of ['online','offline'])window.addEventListener(event,()=>{$('.map').innerHTML=areaMap()});
function footer(){
  return `<footer><div class="wrap"><div class="row footer-links">${logo()}${['about','loans','deposits','farm','faq','contact'].map(key=>action(key)).join('')}<a class="icon-btn" href="#home" aria-label="${label('home')}">${icon('ArrowUp')}</a></div>
    <div class="row copyright"><span>© ${new Date().getFullYear()} ${label('society')} ${label('sub')}</span>${action('credits')}</div>
  </div></footer>`;
}
function updateNav(){
  const marker=Math.min(innerHeight*.36,290);
  const section=['contact','faq','about','services'].find(key=>$('#'+key).getBoundingClientRect().top<=marker);
  const current=section==='services'?(category==='farm'?'services':category):section==='faq'?'services':section||'home';
  for(const link of all('.navlink')){
    const active=link.hash==='#'+current||link.getAttribute('aria-controls')==='menu-'+current;
    if(active && !link.hasAttribute('aria-current'))link.setAttribute('aria-current','location');
    if(!active)link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',updateNav,{passive:true});
function render(){
  document.documentElement.lang=kn?'kn':'en-IN';
  document.documentElement.style.fontSize=(100+size*10)+'%';
  document.title=label('full')+' | '+t('Kodagu','ಕೊಡಗು');
  page.innerHTML=header()+`<main id="main">${hero()}${serviceSection()}${about()}${faq()}${contact()}</main>`+footer();
  products();
}

function showDialog(title,body){
  modal.innerHTML=`<div class="dialog-inner"><div class="row dialog-head"><h2 id="dialogTitle">${title}</h2>${iconBtn('close','X',t('Close','ಮುಚ್ಚಿ'))}</div>${body}</div>`;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  (modal.querySelector('input[type=search]')||modal.querySelector('button')).focus({preventScroll:true});
}
function serviceDetail(type,i){
  const entry=catalogue[type][i];
  const extra=type==='loans'?'emi':type==='deposits'&&i===2?'fd':'visit';
  showDialog(itemName(entry),`
    <div class="detail-type">${icon(entry[0],25)} ${label(type)}</div>
    <p>${t(entry[3],entry[4])}</p>
    <div class="note">${t('For current availability, eligibility, rates and documents, please speak with the Maldare branch.','ಪ್ರಸ್ತುತ ಲಭ್ಯತೆ, ಅರ್ಹತೆ, ದರಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಮಾಲ್ದಾರೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.')}</div>
    <div class="row buttons">${call(label('call'),'btn green')}${action(extra,label(extra)+icon('ArrowRight',16),'text-link')}</div>`);
}
function membership(){
  showDialog(label('member'),`<p>${t('To join the society, start by checking whether your village is in our service area.','ಸದಸ್ಯರಾಗಲು ಮೊದಲು ನಿಮ್ಮ ಗ್ರಾಮ ಸಂಘದ ಕಾರ್ಯವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆಯೇ ಎಂದು ತಿಳಿದುಕೊಳ್ಳಿ.')}</p>
  <div class="note"><b>${t('Villages served','ಸೇವೆ ಲಭ್ಯವಿರುವ ಗ್ರಾಮಗಳು')}</b><br>${t(...villages)}</div>
  <ol><li>${t('Call the branch to check eligibility for your address and occupation.','ನಿಮ್ಮ ವಿಳಾಸ ಮತ್ತು ವೃತ್ತಿಗೆ ಅನುಗುಣವಾಗಿ ಅರ್ಹತೆಯನ್ನು ಶಾಖೆಯಲ್ಲಿ ವಿಚಾರಿಸಿ.')}</li>
  <li>${t('Ask which documents to bring and what share contribution or fees apply.','ಬೇಕಾದ ದಾಖಲೆಗಳು, ಪಾಲು ಬಂಡವಾಳ ಹಾಗೂ ಶುಲ್ಕದ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.')}</li>
  <li>${t('Visit Maldare to request the application and discuss the next steps with staff.','ಅರ್ಜಿಗಾಗಿ ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ ಮುಂದಿನ ಕ್ರಮಗಳನ್ನು ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ಚರ್ಚಿಸಿ.')}</li></ol>
  <div class="row buttons">${call(phone,'btn green')}${action('visit',label('visit')+icon('ArrowRight',17),'text-link')}</div>`);
}
const profile='https://searchcoorg.com/archives/8999';
function showTeam(){
  const rows=[
    ['Vice President','ಉಪಾಧ್ಯಕ್ಷರು','M. N. Bopanna','ಎಂ. ಎನ್. ಬೋಪಣ್ಣ'],
    ['Directors','ನಿರ್ದೇಶಕರು','N. K. Prabhakara, H. Lakshmana Puttaswamy, N. Sharif, B. S. Biddappa, G. B. Somaiah, P. T. Yatish, H. M. Madeva, T. R. Sumitha / C. N. Malathi, Leena','ಎನ್. ಕೆ. ಪ್ರಭಾಕರ, ಎಚ್. ಲಕ್ಷ್ಮಣ ಪುಟ್ಟಸ್ವಾಮಿ, ಎನ್. ಷರೀಫ, ಬಿ. ಎಸ್. ಬಿದ್ದಪ್ಪ, ಜಿ. ಬಿ. ಸೋಮಯ್ಯ, ಪಿ. ಟಿ. ಯತೀಶ್, ಎಚ್. ಎಂ. ಮಾದೇವ, ಟಿ. ಆರ್. ಸುಮಿತ / ಸಿ. ಎನ್. ಮಾಲತಿ, ಲೀನಾ'],
    ['Chief Executive Officer','ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ','M. G. Valsaraju','ಎಂ. ಜಿ. ವಲ್ಸರಾಜು'],
    ['Accountant','ಲೆಕ್ಕಿಗರು','Priya C. T.','ಪ್ರಿಯ ಸಿ. ಟಿ.'],
    ['Clerk','ಗುಮಾಸ್ತರು','Nikhitha K. S.','ನಿಖಿತ ಕೆ. ಎಸ್.'],
    ['Pigmy collector','ಪಿಗ್ಮಿ ಸಂಗ್ರಹಕಾರರು','P. K. Mohan','ಪಿ. ಕೆ. ಮೋಹನ']
  ];
  showDialog(label('team'),`<div class="portraits">${portraits()}</div><p>${t('Names and roles from the published society profile. Contact the branch for the current president and latest board and staff list.','ಪ್ರಕಟಿತ ಸಂಘದ ಪರಿಚಯದಲ್ಲಿರುವ ಹೆಸರುಗಳು ಮತ್ತು ಹುದ್ದೆಗಳು. ಹಾಲಿ ಅಧ್ಯಕ್ಷರು, ಮಂಡಳಿ ಮತ್ತು ಸಿಬ್ಬಂದಿಯ ಇತ್ತೀಚಿನ ಪಟ್ಟಿಗಾಗಿ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.')}</p>
    <dl>${rows.map(([a,b,c,d])=>`<dt>${t(a,b)}</dt><dd>${t(c,d)}</dd>`).join('')}</dl>
    <div class="note">${t('The profile records an A audit classification and service awards from Kodagu District Co-operative Central Bank and Apex Bank, Bengaluru.','ಸಂಘದ ಪರಿಚಯದಲ್ಲಿ ‘ಎ’ ವರ್ಗದ ಆಡಿಟ್ ಹಾಗೂ ಕೊಡಗು ಜಿಲ್ಲಾ ಸಹಕಾರ ಕೇಂದ್ರ ಬ್ಯಾಂಕ್ ಮತ್ತು ಬೆಂಗಳೂರಿನ ಅಪೆಕ್ಸ್ ಬ್ಯಾಂಕ್ ನೀಡಿದ ಸೇವಾ ಪುರಸ್ಕಾರಗಳು ದಾಖಲಾಗಿವೆ.')}</div>
    ${external(profile,'Search Coorg Media '+icon('ArrowUpRight',16),'text-link')}`);
}
function showCredits(){
  showDialog(label('credits'),`<p>${t('Maldare branch, leadership portraits and society information','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಚಿತ್ರ, ನಾಯಕರ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ಸಂಘದ ಮಾಹಿತಿ')} · ${external(profile,'Search Coorg Media')}</p>
  <p>${external('https://commons.wikimedia.org/wiki/File:Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg',t('Robusta coffee, Kodagu','ರೊಬಸ್ಟಾ ಕಾಫಿ, ಕೊಡಗು'))} · ${external('https://commons.wikimedia.org/wiki/File:Areca_Paddy_Mist_Balamuri_Coorg_Feb24_A7C_09428.jpg',t('Areca palms and paddy, Balamuri','ಅಡಿಕೆ ತೋಟ ಮತ್ತು ಗದ್ದೆ, ಬಲಮುರಿ'))}<br>
  © Timothy A. Gonsalves / Wikimedia Commons · ${external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}<br>${t('Resized and converted to WebP. Display crops vary by screen.','ಗಾತ್ರ ಬದಲಿಸಿ ವೆಬ್‌ಪಿ ರೂಪಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗಿದೆ. ಪರದೆಗೆ ಅನುಗುಣವಾಗಿ ಚಿತ್ರದ ಭಾಗ ಕಾಣಿಸುತ್ತದೆ.')}</p>`);
}
function calculator(key){
  const loan=key==='emi';
  const field=(id,title,value,min,max,step=1)=>`<label>${title}<input id="${id}" type="number" inputmode="${step===1?'numeric':'decimal'}" required value="${value}" min="${min}" max="${max}" step="${step}"></label>`;
  showDialog(label(key),`<p>${t('Change the example values to estimate your '+(loan?'monthly instalment.':'maturity amount.'),'ಉದಾಹರಣೆಯ ಮೊತ್ತ ಮತ್ತು ದರ ಬದಲಿಸಿ '+(loan?'ಮಾಸಿಕ ಕಂತಿನ ಅಂದಾಜು ಪಡೆಯಿರಿ.':'ಮುಕ್ತಾಯದ ಮೊತ್ತದ ಅಂದಾಜು ಪಡೆಯಿರಿ.'))}</p>
    <div class="fields">
      ${field('principal',loan?t('Loan amount (₹)','ಸಾಲದ ಮೊತ್ತ (₹)'):t('Deposit amount (₹)','ಠೇವಣಿ ಮೊತ್ತ (₹)'),100000,1,100000000)}
      ${field('rate',t('Annual interest (%)','ವಾರ್ಷಿಕ ಬಡ್ಡಿ (%)'),loan?10:6,0,100,0.01)}
      ${field('term',loan?t('Term (months)','ಅವಧಿ (ತಿಂಗಳು)'):t('Term (years)','ಅವಧಿ (ವರ್ಷ)'),loan?24:3,1,loan?480:30)}
    </div>
    <div class="estimate" aria-live="polite"></div>
    <p class="fine">${loan?t('Assumes equal monthly payments on a reducing balance, excluding fees.','ಇಳಿಮುಖ ಬಾಕಿಯ ಮೇಲೆ ಸಮಾನ ಮಾಸಿಕ ಕಂತುಗಳ ಲೆಕ್ಕಾಚಾರ. ಶುಲ್ಕ ಸೇರಿಲ್ಲ.'):t('Assumes quarterly compounding before tax, with all interest reinvested.','ತೆರಿಗೆಗೆ ಮೊದಲು ಪ್ರತಿ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಬಡ್ಡಿಯನ್ನು ಮರುಹೂಡಿಕೆ ಮಾಡಿ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ.')} ${t('For illustration only. Confirm actual rates and terms with the branch.','ಇದು ಉದಾಹರಣೆ ಮಾತ್ರ. ನಿಜವಾದ ದರ ಮತ್ತು ಷರತ್ತುಗಳನ್ನು ಶಾಖೆಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.')}</p>
    ${call(label('call'),'btn green')}`);
  const format = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
  function update(){
    const error=all('.fields input').find(input=>!input.validity.valid);
    const out=$('.estimate');
    if(error){
      out.textContent=t(`Enter ${error.parentElement.textContent.toLowerCase()} between ${error.min} and ${error.max}. `,`${error.parentElement.textContent} ${error.min} ಮತ್ತು ${error.max} ನಡುವೆ ನಮೂದಿಸಿ. `)+(error.id==='rate'?t('Use up to two decimals.','ಎರಡು ದಶಮಾಂಶದವರೆಗೆ ಬಳಸಿ.'):t('Use a whole number.','ಪೂರ್ಣ ಸಂಖ್ಯೆ ಬಳಸಿ.'));
      return;
    }
    const [p,r,n]=all('.fields input').map(input=>input.valueAsNumber);
    const monthly=r/1200;
    const result=loan?(monthly?p*monthly/-Math.expm1(-n*Math.log1p(monthly)):p/n):p*(1+r/400)**(4*n);
    const total=loan?result*n:result;
    out.innerHTML=`${loan?t('Monthly instalment','ಮಾಸಿಕ ಕಂತು'):t('Maturity amount','ಮುಕ್ತಾಯದ ಮೊತ್ತ')}<strong>${format.format(result)}</strong>
      <div class="row"><span>${loan?t('Total repayment','ಒಟ್ಟು ಮರುಪಾವತಿ'):t('Principal','ಅಸಲು')}<b>${format.format(loan?total:p)}</b></span><span>${t('Total interest','ಒಟ್ಟು ಬಡ್ಡಿ')}<b>${format.format(total-p)}</b></span></div>`;
  }
  $('.fields').addEventListener('input',update);
  update();
}
function searchSite(){
  const items=['loans','deposits','farm','member','emi','fd','about','team','faq','contact','visit'].map(key=>[key,label(key),names[key].join(' ')]);
  items.push(['leadership',t('Society leadership','ಸಂಘದ ನಾಯಕತ್ವ'),'leadership president CEO subbaiah valsaraju ನಾಯಕತ್ವ ಅಧ್ಯಕ್ಷರು ಸುಬ್ಬಯ್ಯ ವಲ್ಸರಾಜು']);
  for(const [type,list] of Object.entries(catalogue))list.forEach((p,i)=>items.push([productKey(type,i),itemName(p),p.slice(1,3).join(' ')]));
  questions.forEach(([a,b],i)=>items.push(['question-'+i,t(a,b),a+' '+b]));
  showDialog(label('search'),`<input type="search" aria-label="${label('search')}" placeholder="${t('Search loans, deposits, branch…','ಸಾಲ, ಠೇವಣಿ, ಶಾಖೆ ಹುಡುಕಿ…')}"><div class="results"></div>`);
  const field=$('input[type=search]');
  const list=()=>{
    const q=field.value.toLowerCase().trim();
    const results=items.filter(([, ,keywords])=>q.split(/\s+/).every(word=>keywords.toLowerCase().includes(word)));
    $('.results').innerHTML=results.map(([key,title])=>action(key,title+icon('ArrowUpRight',17))).join('')||`<p>${t('No matches. Try another term or contact the branch.','ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ. ಬೇರೆ ಪದ ಬಳಸಿ ಅಥವಾ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.')}</p>${call(phone,'text-link')}`;
  };
  field.addEventListener('input',list);
  field.addEventListener('keydown',e=>{if(e.key==='Enter')$('.results button')?.click()});
  list();
}

function changeSlide(index){
  currentSlide=(index+slides.length)%slides.length;
  all('.scene').forEach((img,i)=>{
    img.classList.toggle('shown',i===currentSlide);
    img.setAttribute('aria-hidden',i!==currentSlide);
  });
  all('.dots button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===currentSlide));
  $('#slideText').innerHTML=slideText();
}
function closeMenus(){
  all('.dropdown .navlink').forEach(el=>{el.setAttribute('aria-expanded','false');el.nextElementSibling.hidden=true});
}
function mobileMenu(open){
  $('#navToggle').setAttribute('aria-expanded',open);
  $('#navToggle').innerHTML=icon(open?'X':'Menu',25);
  $('#nav').classList.toggle('open',open);
}
function go(key,trigger){
  const [type,id]=key.split('-');
  if(id!==undefined && catalogue[type])return serviceDetail(type,Number(id));
  if(key==='emi'||key==='fd')return calculator(key);
  if(key==='search')return searchSite();
  if(key==='member')return membership();
  if(key==='team')return showTeam();
  if(key==='credits')return showCredits();
  if(modal.open)modal.close();
  if(key==='close')return;
  if(key==='next'||key==='prev')return changeSlide(currentSlide+(key==='next'?1:-1));
  if(key==='more'){
    expanded=!expanded;
    products();
    $('.more').focus({preventScroll:true});
    if(!expanded)$('#services').scrollIntoView();
    return;
  }
  if(catalogue[key]){
    category=key;
    expanded=false;
    products();
    if(trigger.closest('.filters'))return;
    key='services';
  }
  if(type==='question'){
    all('details')[id].open=true;
    key='faq';
  }
  if(key==='visit')key='contact';
  const section=document.getElementById(key);
  if(section){
    section.tabIndex=-1;
    section.focus({preventScroll:true});
    section.scrollIntoView();
  }
}
document.addEventListener('click',e=>{
  const element=e.target.closest('a,button');
  const open=element?.getAttribute('aria-expanded')==='true';
  closeMenus();
  if(element?.id==='navToggle'){
    mobileMenu(!open);
    if(!open && e.detail===0)$('#nav .navlink').focus();
    return;
  }
  if(element?.matches('.dropdown .navlink')){
    element.setAttribute('aria-expanded',!open);
    element.nextElementSibling.hidden=open;
    return;
  }
  mobileMenu(false);
  if(!element)return;
  const data=element.dataset;
  if(data.lang){
    if(kn===(data.lang==='kn'))return;
    const edge=$('header').getBoundingClientRect().bottom;
    const section=all('main section[id]').find(el=>el.getBoundingClientRect().bottom>edge+1);
    const top=section?.getBoundingClientRect().top;
    const questionsOpen=all('details').map(el=>el.open);
    kn=data.lang==='kn';
    preference('language',data.lang);
    render();
    all('details').forEach((el,i)=>el.open=questionsOpen[i]);
    if(top<=edge+10){
      window.scrollBy({top:$('#'+section.id).getBoundingClientRect().top-top,behavior:'instant'});
    }
    $('[data-lang="'+data.lang+'"]').focus({preventScroll:true});
  }
  if(data.size){
    size=Number(data.size);
    preference('size',size);
    document.documentElement.style.fontSize=(100+size*10)+'%';
    all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b===element));
  }
  if(data.slide!==undefined)changeSlide(Number(data.slide));
  if(data.go)go(data.go,element);
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||modal.open)return;
  const open=$('.dropdown [aria-expanded=true]');
  if(open){closeMenus();open.focus()}
  else if($('#nav.open')){mobileMenu(false);$('#navToggle').focus()}
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.dropdown'))closeMenus();
  if(!e.target.closest('header'))mobileMenu(false);
});
render();
let swipeStart;

page.addEventListener('touchstart',e=>{swipeStart=e.target.closest('.hero')?e.changedTouches[0]:null},{passive:true});
page.addEventListener('touchend',e=>{
  if(!swipeStart)return;
  const dx=e.changedTouches[0].clientX-swipeStart.clientX;
  const dy=e.changedTouches[0].clientY-swipeStart.clientY;
  if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(dy))changeSlide(currentSlide+(dx>0?-1:1));
  swipeStart=null;
},{passive:true});

