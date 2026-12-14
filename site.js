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
const shree = () => t('Shree','ಶ್ರೀ');
const presidentName = key => shree()+' '+t(...presidents[key]);
const ceoName = () => shree()+' '+t('M. G. Valsaraju','ಎಂ. ಜಿ. ವಲ್ಸರಾಜು');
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
const branchCoordinates = '12.318040922196621,75.93892101809087';
const mapQuery = encodeURIComponent(branchCoordinates);
const action = (key,title=label(key),cls='') => `<button class="${cls}" data-go="${key}">${title}</button>`;
const iconBtn = (key,symbol,title) => `<button class="icon-btn" data-go="${key}" aria-label="${title}" title="${title}">${icon(symbol,22)}</button>`;
const call = (text,cls='') => `<a href="tel:+919483393842" class="${cls}">${icon('Phone',18)}${text}</a>`;
const external = (url,text,cls='') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const itemName = item => t(item[1],item[2]);
const logo = () => `<a class="brand" href="#home"><img width="58" height="58" src="${asset('emblem.svg')}" alt=""><span>${label('society')}<small>${label('sub')}</small></span></a>`;
const eyebrow = text => `<div class="eyebrow">${text}</div>`;
const productKey = (type,i) => type+'-'+i;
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
          <a class="navlink" href="#rates">${label('rates')}</a>
          <a class="navlink" href="#statements">${label('statements')}</a>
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
    ${quickLinks.map(([key,symbol])=>action(key,icon(symbol,23)+label(key))).join('')}
  </div>`;
}
function serviceSection(){
  return `<section id="services" class="wrap section">
    <div class="section-head row"><h2>${t('Our services','ನಮ್ಮ ಸೇವೆಗಳು')}</h2>
    <div class="filters row">${Object.keys(catalogue).map(key=>action(key,label(key))).join('')}</div></div>
    <div id="products"></div>
  </section>`;
}
function products(){
  all('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.go===category));
  const list = catalogue[category];
  $('#products').innerHTML=`<div class="product-grid">${list.slice(0,expanded?list.length:6).map((p,i)=>action(productKey(category,i),`${icon(p[0],28)}<span>${itemName(p)}</span>${icon('ArrowUpRight',19)}`)).join('')}</div>
    ${list.length>6?action('more',(expanded?t('Show fewer loans','ಕಡಿಮೆ ತೋರಿಸಿ'):t('View all loans','ಎಲ್ಲಾ ಸಾಲಗಳನ್ನು ನೋಡಿ'))+icon('ChevronDown',17),'more '+(expanded?'up':'')):''}`;
  updateNav();
}
function portraits(){
  const people=[
    ['subbaiah',presidentName('subbaiah'),t('President','ಅಧ್ಯಕ್ಷರು')],
    ['valsaraju',ceoName(),t('Chief Executive Officer','ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ')]
  ];
  return people.map(([src,name,role])=>`<figure><img src="${asset(src+'.jpg')}" loading="lazy" alt="${name}" width="112" height="140">
    <figcaption><strong>${name}</strong>${role}</figcaption></figure>`).join('');
}
function termLabel([,start,end]){
  if(!start)return '';
  return end ? start+'–'+end : t('Began in '+start,start+'ರಲ್ಲಿ ಆರಂಭ');
}
function portraitDates(key){
  return presidentTerms.filter(row=>row[0]===key).map(termLabel).filter(Boolean).join(' · ');
}
function staffGallery(){
  return `<section id="staff" aria-labelledby="staff-title">
    <div class="archive-head">
      <h2 id="staff-title">${label('staff')}</h2>
      ${action('team',label('team')+icon('ArrowRight',17),'text-link')}
    </div>
    <div class="staff-photos">
      ${branchStaff.map(({photo,name,role})=>`<figure>
        <img src="${asset(photo)}" loading="lazy" width="172" height="215" alt="">
        <figcaption><strong>${t(...name)}</strong>${t(...role)}</figcaption>
      </figure>`).join('')}
    </div>
  </section>`;
}
function presidentGallery(){
  return `<section id="presidents" aria-labelledby="presidents-title">
    <div class="row archive-head">
      <h2 id="presidents-title">${t('Presidents of the society','ಸಂಘದ ಅಧ್ಯಕ್ಷರು')}</h2>
      ${action('terms',t('Terms of office','ಅಧಿಕಾರಾವಧಿ')+icon('ArrowUpRight',16),'text-link')}
    </div>
    <div class="archive-grid" id="president-photos">
      ${presidentPhotos.map((key,i)=>{
        return `<button class="archive-card" data-go="portrait-${i}" aria-haspopup="dialog">
          <img loading="lazy" src="${asset('president-'+key+'.jpg')}" alt="">
          <strong>${presidentName(key)}</strong>
        </button>`;
      }).join('')}
    </div>
  </section>`;
}
function showTerms(){
  showDialog(t('Presidents and terms','ಅಧ್ಯಕ್ಷರು ಮತ್ತು ಅಧಿಕಾರಾವಧಿ'),`
    <p class="fine">${t('The branch board lists the first four entries without dates. For the term that began in 1999, it gives only the start year.','ಶಾಖೆಯ ಫಲಕದಲ್ಲಿ ಮೊದಲ ನಾಲ್ಕು ಹೆಸರುಗಳ ಎದುರು ವರ್ಷಗಳನ್ನು ನಮೂದಿಸಿಲ್ಲ. 1999ರಲ್ಲಿ ಆರಂಭವಾದ ಅವಧಿಗೆ ಆರಂಭದ ವರ್ಷವನ್ನು ಮಾತ್ರ ನೀಡಲಾಗಿದೆ.')}</p>
    <table class="terms"><thead><tr><th scope="col">${t('President','ಅಧ್ಯಕ್ಷರು')}</th><th scope="col">${t('Term','ಅಧಿಕಾರಾವಧಿ')}</th></tr></thead>
      <tbody>${presidentTerms.map(row=>`<tr><th scope="row">${presidentName(row[0])}</th><td>${termLabel(row)||'—'}</td></tr>`).join('')}</tbody>
    </table>`);
}
function showPortrait(index){
  const key=presidentPhotos[index];
  const name=presidentName(key);
  const dates=portraitDates(key);
  const previous=modal.querySelector('.portrait-view') && document.activeElement?.dataset.go;
  showDialog(name,`<div class="portrait-view" data-index="${index}">
    <img alt="${name}" src="${asset('president-'+key+'.jpg')}">
    <p>${t('President','ಅಧ್ಯಕ್ಷರು')}${dates?' · '+dates:''}</p>
    <div class="row">${iconBtn('previousPortrait','ArrowLeft',t('Previous portrait','ಹಿಂದಿನ ಭಾವಚಿತ್ರ'))}
      <span>${index+1} / ${presidentPhotos.length}</span>
      ${iconBtn('nextPortrait','ArrowRight',t('Next portrait','ಮುಂದಿನ ಭಾವಚಿತ್ರ'))}
    </div>
  </div>`);
  if(previous)modal.querySelector('[data-go="'+previous+'"]')?.focus({preventScroll:true});
}
function movePortrait(step){
  const index=Number(modal.querySelector('.portrait-view').dataset.index);
  showPortrait((index+step+presidentPhotos.length)%presidentPhotos.length);
}
function about(){
  return `<section id="about" class="pale">
    <div class="wrap section split">
      <div class="photo"><img loading="lazy" src="${asset('hills.webp')}" alt="${t('Areca palms and paddy fields in Balamuri, Kodagu','ಕೊಡಗಿನ ಬಲಮುರಿಯ ಅಡಿಕೆ ತೋಟ ಮತ್ತು ಗದ್ದೆ')}"></div>
      <div class="history">
        <h2>${t('History of the society','ಸಂಘದ ಇತಿಹಾಸ')}</h2>
        <p>${t(`The society was founded in Maldare on 27 November 1976. The branch’s list of presidents begins with ${presidentName('madappa')}.`,`ಮಾಲ್ದಾರೆಯಲ್ಲಿ 1976ರ ನವೆಂಬರ್ 27ರಂದು ಸಂಘ ಸ್ಥಾಪನೆಯಾಯಿತು. ಶಾಖೆಯ ಅಧ್ಯಕ್ಷರ ಪಟ್ಟಿಯಲ್ಲಿ ಮೊದಲ ಹೆಸರು ${presidentName('madappa')} ಅವರದು.`)}</p>
        <p>${t('The society provides crop loans, seeds and fertilisers to local farmers. It had 1,908 members in 2021–22 and marked its 50th anniversary in November 2026.','ಸಂಘವು ಸ್ಥಳೀಯ ರೈತರಿಗೆ ಬೆಳೆ ಸಾಲ, ಬಿತ್ತನೆ ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರ ಒದಗಿಸುತ್ತದೆ. 2021–22ರಲ್ಲಿ ಸಂಘದಲ್ಲಿ 1,908 ಸದಸ್ಯರಿದ್ದರು. 2026ರ ನವೆಂಬರ್‌ನಲ್ಲಿ ಸಂಘಕ್ಕೆ 50 ವರ್ಷ ತುಂಬಿದವು.')}</p>
        <div id="leadership">${portraits()}</div>
      </div>
      ${staffGallery()}
      ${presidentGallery()}
    </div>
  </section>`;
}
function rates(){
  const {effective,deposits,loans}=interestRates;
  const percent=value=>value.toFixed(2)+'%';
  const date=t(...effective);
  const calculatorLink=key=>action(key,label(key)+icon('ArrowUpRight',16),'text-link');
  return `<section id="rates" aria-labelledby="rates-title" class="wrap">
    <div class="row finance-heading">
      <div>
        <h2 id="rates-title">${label('rates')}</h2>
        <p>${t(`The rates below follow the ${date} schedule, with a revised rate for gold jewellery loans. Call the Maldare branch to confirm current rates.`,`ಇಲ್ಲಿ ${date}ರ ಪಟ್ಟಿಯ ಬಡ್ಡಿದರಗಳನ್ನು ನೀಡಲಾಗಿದೆ. ಚಿನ್ನಾಭರಣ ಸಾಲದ ಬಡ್ಡಿದರವನ್ನು ಪರಿಷ್ಕರಿಸಲಾಗಿದೆ. ಪ್ರಸ್ತುತ ಬಡ್ಡಿದರಗಳಿಗೆ ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ.`)}</p>
      </div>
      ${call(phone,'btn green')}
    </div>
    <div class="rate-tables">
      <div>
        <table class="deposit-rates">
          <caption>${t('Fixed deposits','ನಿರಖು ಠೇವಣಿ')}</caption>
          <thead><tr><th scope="col">${t('Term','ಅವಧಿ')}</th><th scope="col">${t('General','ಸಾಮಾನ್ಯ')}</th><th scope="col">${t('Senior citizens','ಹಿರಿಯ ನಾಗರಿಕರು')}</th></tr></thead>
          <tbody>${deposits.map(([days,general,senior])=>`<tr>
            <th scope="row">${t(`Up to ${days} days`,`${days} ದಿನಗಳವರೆಗೆ`)}</th>
            <td>${percent(general)}</td><td>${percent(senior)}</td>
          </tr>`).join('')}</tbody>
        </table>
        ${calculatorLink('fd')}
      </div>
      <div>
        <table class="loan-rates">
          <caption>${label('loans')}</caption>
          <thead><tr><th scope="col">${t('Loan type','ಸಾಲದ ವಿಧ')}</th><th scope="col">${t('Interest rate','ಬಡ್ಡಿದರ')}</th></tr></thead>
          <tbody>${loans.map(([en,ka,rate])=>`<tr>
            <th scope="row">${t(en,ka)}</th>
            <td>${Array.isArray(rate)?t(...rate):percent(rate)}</td>
          </tr>`).join('')}</tbody>
        </table>
        ${calculatorLink('emi')}
      </div>
    </div>
  </section>`;
}
function statements(){
  const reports=financialStatements.map(({year,file,title})=>
    `<li><a href="${asset(file)}" download="${file}">
      <span>${year} · ${t(...title)}</span>
      <span>${t('Download PDF','PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ')}</span>
    </a></li>`).join('');
  return `<section id="statements" aria-labelledby="statements-title" class="wrap">
    <div class="row finance-heading">
      <div>
        <h2 id="statements-title">${label('statements')}</h2>
        <p>${t('To request a balance sheet or profit and loss statement, call the Maldare branch and specify the financial year.','ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಅಥವಾ ಲಾಭ ಮತ್ತು ನಷ್ಟದ ಖಾತೆಯ ಪ್ರತಿ ಪಡೆಯಲು ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ. ಯಾವ ಹಣಕಾಸು ವರ್ಷದ ಪ್ರತಿ ಬೇಕೆಂದು ತಿಳಿಸಿ.')}</p>
      </div>
      ${call(label('call'),'btn green')}
    </div>
    ${reports?`<ul class="statement-list">${reports}</ul>`:''}
  </section>`;
}
function contact(){
  return `<section id="contact"><div class="wrap section split">
    <div><h2>${t('Maldare branch','ಮಾಲ್ದಾರೆ ಶಾಖೆ')}</h2>
      <p class="address">${icon('MapPin',22)}<span>${label('full')}<br>${t('Maldare, Virajpet taluk, Kodagu district, Karnataka 571253','ಮಾಲ್ದಾರೆ, ವಿರಾಜಪೇಟೆ ತಾಲ್ಲೂಕು, ಕೊಡಗು ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ 571253')}</span></p>
      <p>${t('Call the branch to confirm opening hours before your visit.','ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ ಕೆಲಸದ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.')}</p>
      <div class="row buttons">${call(phone,'btn green')}${external('https://www.google.com/maps/search/?api=1&amp;query='+mapQuery,t('Open in Maps','ನಕ್ಷೆ ತೆರೆಯಿರಿ')+icon('ArrowUpRight',18),'text-link')}</div>
    </div>
    <div class="map">${areaMap()}</div>
  </div></section>`;
}
function areaMap(){
  if(!navigator.onLine)return `<img class="offline" src="${asset('maldare.jpg')}" alt="${t('Maldare branch exterior','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಕಟ್ಟಡ')}">`;
  return `<iframe title="${t('Maldare branch location','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಸ್ಥಳ')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${mapQuery}&amp;z=18&amp;hl=${kn?'kn':'en'}&amp;output=embed" allowfullscreen></iframe>`;
}
for(const event of ['online','offline'])window.addEventListener(event,()=>{$('.map').innerHTML=areaMap()});
function footer(){
  return `<footer><div class="wrap"><div class="row footer-links">${logo()}<a href="#rates">${label('rates')}</a><a href="#statements">${label('statements')}</a>${action('credits')}<a class="icon-btn" href="#home" aria-label="${label('home')}">${icon('ArrowUp')}</a></div>
    <div class="copyright">© ${new Date().getFullYear()} ${label('full')}</div>
  </div></footer>`;
}
function updateNav(){
  const marker=$('header').getBoundingClientRect().bottom+16;
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-1;
  const current=atEnd && ['#statements','#contact'].includes(location.hash)
    ? location.hash.slice(1)
    : ['contact','statements','about','rates','services'].find(key=>$('#'+key).getBoundingClientRect().top<=marker)||'home';
  for(const link of all('.navlink')){
    const active=link.hash==='#'+current;
    if(active && !link.hasAttribute('aria-current'))link.setAttribute('aria-current','location');
    if(!active)link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('hashchange',updateNav);
window.addEventListener('resize',updateNav);
function render(){
  document.documentElement.lang=kn?'kn':'en-IN';
  document.documentElement.style.fontSize=(100+size*10)+'%';
  document.title=label('full')+' | '+t('Kodagu','ಕೊಡಗು');
  page.innerHTML=header()+`<main id="main">${hero()}${serviceSection()}${rates()}${about()}${statements()}${contact()}</main>`+footer();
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
  <div class="facts">${[['1,908','Members (2021–22)','ಸದಸ್ಯರು (2021–22)'],['₹92,62,970','Class A shares','ಎ ವರ್ಗದ ಪಾಲು'],['₹18,596','Class C shares','ಸಿ ವರ್ಗದ ಪಾಲು']].map(([n,en,ka])=>`<span><b>${n}</b>${t(en,ka)}</span>`).join('')}</div>
  <div class="row buttons">${call(phone,'btn green')}${action('visit',label('visit')+icon('ArrowRight',17),'text-link')}</div>`);
}
const profile='https://searchcoorg.com/archives/8999';
function showTeam(){
  const rows=[
    ['Vice President','ಉಪಾಧ್ಯಕ್ಷರು','Shree M. N. Bopanna','ಶ್ರೀ ಎಂ. ಎನ್. ಬೋಪಣ್ಣ'],
    ['Directors','ನಿರ್ದೇಶಕರು','N. K. Prabhakara, H. Lakshmana Puttaswamy, N. Sharif, B. S. Biddappa, G. B. Somaiah, P. T. Yatish, H. M. Madeva, T. R. Sumitha / C. N. Malathi, Leena','ಎನ್. ಕೆ. ಪ್ರಭಾಕರ, ಎಚ್. ಲಕ್ಷ್ಮಣ ಪುಟ್ಟಸ್ವಾಮಿ, ಎನ್. ಷರೀಫ, ಬಿ. ಎಸ್. ಬಿದ್ದಪ್ಪ, ಜಿ. ಬಿ. ಸೋಮಯ್ಯ, ಪಿ. ಟಿ. ಯತೀಶ್, ಎಚ್. ಎಂ. ಮಾದೇವ, ಟಿ. ಆರ್. ಸುಮಿತ / ಸಿ. ಎನ್. ಮಾಲತಿ, ಲೀನಾ'],
    ...branchStaff.map(({role,name})=>[...role,...name]),
    ['Pigmy collector','ಪಿಗ್ಮಿ ಸಂಗ್ರಹಕಾರರು','P. K. Mohan','ಪಿ. ಕೆ. ಮೋಹನ']
  ];
  showDialog(label('team'),`<div class="portraits">${portraits()}</div><p>${t('Contact the branch for the latest board and staff list.','ಮಂಡಳಿ ಮತ್ತು ಸಿಬ್ಬಂದಿಯ ಇತ್ತೀಚಿನ ಪಟ್ಟಿಗಾಗಿ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.')}</p>
    <dl>${rows.map(([a,b,c,d])=>`<dt>${t(a,b)}</dt><dd>${t(c,d)}</dd>`).join('')}</dl>
    ${action('staff',t('View staff photos','ಸಿಬ್ಬಂದಿಯ ಭಾವಚಿತ್ರಗಳನ್ನು ನೋಡಿ')+icon('ArrowRight',17),'text-link staff-link')}
    <div class="note">${t('The profile records an A audit classification and service awards from Kodagu District Co-operative Central Bank and Apex Bank, Bengaluru.','ಸಂಘದ ಪರಿಚಯದಲ್ಲಿ ‘ಎ’ ವರ್ಗದ ಆಡಿಟ್ ಹಾಗೂ ಕೊಡಗು ಜಿಲ್ಲಾ ಸಹಕಾರ ಕೇಂದ್ರ ಬ್ಯಾಂಕ್ ಮತ್ತು ಬೆಂಗಳೂರಿನ ಅಪೆಕ್ಸ್ ಬ್ಯಾಂಕ್ ನೀಡಿದ ಸೇವಾ ಪುರಸ್ಕಾರಗಳು ದಾಖಲಾಗಿವೆ.')}</div>
    ${external(profile,'Search Coorg Media '+icon('ArrowUpRight',16),'text-link')}`);
}
function showCredits(){
  showDialog(label('credits'),`<p>${t('Maldare branch, leadership portraits and society information','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಚಿತ್ರ, ನಾಯಕರ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ಸಂಘದ ಮಾಹಿತಿ')} · ${external(profile,'Search Coorg Media')}</p>
  <p>${t('Presidents’ gallery and terms of office · Portraits and records from the Maldare branch.','ಅಧ್ಯಕ್ಷರ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ಅಧಿಕಾರಾವಧಿ · ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಭಾವಚಿತ್ರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು.')}</p>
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
  const items=['loans','deposits','farm','member','emi','fd','about','team','contact','visit'].map(key=>[key,label(key),names[key].join(' ')]);
  items.push(['rates',label('rates'),[...names.rates,...interestRates.effective,...interestRates.loans.flatMap(row=>row.slice(0,2)),'loan deposit fixed FD interest rates senior citizens ಬಡ್ಡಿ ದರ ಸಾಲ ಠೇವಣಿ ಹಿರಿಯ ನಾಗರಿಕರು'].join(' ')]);
  items.push(['statements',label('statements'),names.statements.join(' ')+' financial reports annual accounts balance sheet profit and loss PDF ಹಣಕಾಸು ವರದಿ ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಲಾಭ ಮತ್ತು ನಷ್ಟದ ಖಾತೆ']);
  items.push(['staff',label('staff'),[...names.staff,'photos portraits team ಸಿಬ್ಬಂದಿಯ ಭಾವಚಿತ್ರಗಳು',...branchStaff.flatMap(({name,role})=>[...name,...role])].join(' ')]);
  items.push(['leadership',t('Society leadership','ಸಂಘದ ನಾಯಕತ್ವ'),'leadership president CEO subbaiah valsaraju ನಾಯಕತ್ವ ಅಧ್ಯಕ್ಷರು ಸುಬ್ಬಯ್ಯ ವಲ್ಸರಾಜು']);
  items.push(['about',t('History of the society','ಸಂಘದ ಇತಿಹಾಸ'),'history 1976 2026 ಇತಿಹಾಸ ಸ್ಥಾಪನೆ']);
  items.push(['presidents',t('Presidents’ gallery','ಅಧ್ಯಕ್ಷರ ಭಾವಚಿತ್ರಗಳು'),'presidents gallery photos ಅಧ್ಯಕ್ಷರು ಅಧ್ಯಕ್ಷರ ಭಾವಚಿತ್ರಗಳು']);
  items.push(['terms',t('Presidents and terms','ಅಧ್ಯಕ್ಷರು ಮತ್ತು ಅಧಿಕಾರಾವಧಿ'),'presidents terms shree ಶ್ರೀ ಅಧ್ಯಕ್ಷರು ಅಧಿಕಾರಾವಧಿ '+Object.values(presidents).flat().join(' ')]);
  for(const [type,list] of Object.entries(catalogue))list.forEach((p,i)=>items.push([productKey(type,i),itemName(p),[p[1],p[2],p[5]].join(' ')]));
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
  if(key==='terms')return showTerms();
  if(type==='portrait')return showPortrait(Number(id));
  if(key==='previousPortrait'||key==='nextPortrait')return movePortrait(key==='previousPortrait'?-1:1);
  if(key==='credits')return showCredits();
  if(modal.open)modal.close();
  if(key==='close')return;
  if(key==='next'||key==='prev')return changeSlide(currentSlide+(key==='next'?1:-1));
  if(key==='more'){
    expanded=!expanded;
    products();
    $('#products .more').focus({preventScroll:true});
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
  if(element?.id==='navToggle'){
    const open=element.getAttribute('aria-expanded')==='true';
    mobileMenu(!open);
    if(!open && e.detail===0)$('#nav .navlink').focus();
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
    kn=data.lang==='kn';
    preference('language',data.lang);
    render();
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
  if(modal.open && modal.querySelector('.portrait-view') && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    return movePortrait(e.key==='ArrowLeft'?-1:1);
  }
  if(e.key!=='Escape'||modal.open)return;
  if($('#nav.open')){mobileMenu(false);$('#navToggle').focus()}
});
document.addEventListener('focusin',e=>{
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

