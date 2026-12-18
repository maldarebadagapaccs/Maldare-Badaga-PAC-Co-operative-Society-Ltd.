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
const bundled=Boolean(window.siteImages);
const query=new URLSearchParams(location.search);
const pages={statements:'financial-statements.html',hospitals:'hospitals.html',events:'event-gallery.html',documents:'documents.html'};
const requestedPage=bundled?query.get('page'):document.body.dataset.page;
const subpage=Object.hasOwn(pages,requestedPage)?requestedPage:null;
if(location.protocol==='file:'&&query.has('lang')){
  kn=query.get('lang')!=='en';
  preference('language',kn?'kn':'en');
}
function pageLink(path){
  if(!path||location.protocol!=='file:')return path;
  return path+(path.includes('?')?'&':'?')+'lang='+(kn?'kn':'en');
}
const homeLink=key=>pageLink(subpage?'index.html':'')+'#'+key;
const sectionLink=key=>subpage===key?'#home':pageLink(bundled?'?page='+key:pages[key]);
function pageLinks(cls){
  const shortNames=cls==='navlink'?(kn?{events:'ಚಿತ್ರಸಂಪುಟ',documents:'ದಾಖಲೆಗಳು'}:{documents:'Documents',hospitals:'Hospitals'}):{};
  return Object.keys(pages).map(key=>`<a class="${cls}" href="${sectionLink(key)}" title="${label(key)}" ${subpage===key?'aria-current="page"':''}>${shortNames[key]?`<span class="wide-name">${label(key)}</span><span class="short-name">${shortNames[key]}</span>`:label(key)}</a>`).join('');
}
let category = 'loans', expanded = false;
const t = (en,kannada) => kn ? kannada : en;
const honorific = () => t('Shri','ಶ್ರೀ');
const presidentName = key => honorific()+' '+t(...presidents[key]);
const vicePresident = ['M. N. Bopanna','ಎಂ. ಎನ್. ಬೋಪಣ್ಣ'];
const ceoName = () => honorific()+' '+t('M. G. Valsaraju','ಎಂ. ಜಿ. ವಲ್ಸರಾಜು');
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
const logo = () => `<a class="brand" href="${homeLink('home')}"><img width="58" height="58" src="${asset('emblem.svg')}" alt=""><span>${label('society')}<small>${label('sub')}</small></span></a>`;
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
          <a class="navlink" href="${homeLink('home')}">${label('home')}</a>
          <a class="navlink" href="${homeLink('people')}">${label('team')}</a>
          <a class="navlink" href="${homeLink('services')}">${label('services')}</a>
          <a class="navlink" href="${homeLink('rates')}">${label('rates')}</a>
          ${pageLinks('navlink')}
          <a class="navlink mobile" href="${homeLink('contact')}">${label('contact')}</a>
        </nav>
        <div class="row navtools">
          ${subpage?'':iconBtn('search','Search',label('search'))}
          <a class="btn green" href="${homeLink('contact')}">${label('contact')}${icon('ArrowUpRight',18)}</a>
          <button class="mobile icon-btn" id="navToggle" aria-controls="nav" aria-expanded="false" aria-label="${t('Menu','ಮೆನು')}">${icon('Menu',25)}</button>
        </div>
      </div>
    </header>`;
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
    [currentPresident,presidentName(currentPresident),t('President','ಅಧ್ಯಕ್ಷರು')],
    ['bopanna',honorific()+' '+t(...vicePresident),t('Vice President','ಉಪಾಧ್ಯಕ್ಷರು')],
    ['valsaraju',ceoName(),t('Chief Executive Officer','ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ')]
  ];
  return people.map(([src,name,role])=>`<figure>
    <span class="leader-photo"><img class="${src}" src="${asset(src+'.jpg')}" loading="lazy" alt="" width="172" height="215"></span>
    <figcaption><strong>${name}</strong>${role}</figcaption></figure>`).join('');
}
function termLabel([,start,end]){
  if(!start)return '';
  return end ? start+'–'+end : t('Began in '+start,start+'ರಲ್ಲಿ ಆರಂಭ');
}
function portraitDates(key){
  return formerTerms.filter(row=>row[0]===key).map(termLabel).filter(Boolean).join(' · ');
}
function staffGallery(){
  // Only the small group-photo crop needs extra clarity.
  return `<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
    <defs>
      <filter id="staff-clarity" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" edgeMode="duplicate" result="soft"/>
        <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.95" k3="-0.95"/>
        <feComponentTransfer>
          <feFuncR type="gamma" exponent="0.89"/>
          <feFuncG type="gamma" exponent="0.89"/>
          <feFuncB type="gamma" exponent="0.89"/>
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
  <section id="staff" aria-labelledby="staff-title">
    <h3 id="staff-title">${label('staff')}</h3>
    <div class="staff-photos">
      ${branchStaff.map(({photo,name,role,enhancement})=>`<figure>
        <img src="${asset(photo)}" ${enhancement?`data-enhance="${enhancement}"`:''} loading="lazy" width="172" height="215" alt="">
        <figcaption><strong>${t(...name)}</strong>${t(...role)}</figcaption>
      </figure>`).join('')}
    </div>
  </section>`;
}
function presidentGallery(){
  return `<section id="presidents" aria-labelledby="presidents-title">
    <div class="row archive-head">
      <h2 id="presidents-title">${label('presidents')}</h2>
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
  showDialog(label('terms'),`
    <p class="fine">${t('The branch board gives no dates for the first four entries.','ಶಾಖೆಯ ಫಲಕದಲ್ಲಿ ಮೊದಲ ನಾಲ್ಕು ಹೆಸರುಗಳ ಎದುರು ವರ್ಷಗಳನ್ನು ನಮೂದಿಸಿಲ್ಲ.')}</p>
    <table class="terms"><thead><tr><th scope="col">${t('President','ಅಧ್ಯಕ್ಷರು')}</th><th scope="col">${t('Term','ಅಧಿಕಾರಾವಧಿ')}</th></tr></thead>
      <tbody>${formerTerms.map(row=>`<tr><th scope="row">${presidentName(row[0])}</th><td>${termLabel(row)||'—'}</td></tr>`).join('')}</tbody>
    </table>`);
}
function showPortrait(index){
  const key=presidentPhotos[index];
  const name=presidentName(key);
  const dates=portraitDates(key);
  const previous=modal.querySelector('.portrait-view') && document.activeElement?.dataset.go;
  showDialog(name,`<div class="portrait-view" data-index="${index}">
    <img alt="${name}" src="${asset('president-'+key+'.jpg')}">
    <p>${t('Former president','ಮಾಜಿ ಅಧ್ಯಕ್ಷರು')}${dates?' · '+dates:''}</p>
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
  return `<section id="about" aria-labelledby="history-title">
    <div class="wrap history">
      <div>
        ${eyebrow(t('Maldare, Kodagu · Est. 1976','ಮಾಲ್ದಾರೆ, ಕೊಡಗು · ಸ್ಥಾಪನೆ 1976'))}
        <h1 id="history-title">${t('History of the society','ಸಂಘದ ಇತಿಹಾಸ')}</h1>
        <p>${t(`Maldare Badaga Primary Agricultural Credit Co-operative Society was founded on 27 November 1976. ${presidentName('madappa')} was its first recorded president.`,`ಮಾಲ್ದಾರೆ ಬಾಡಗ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘವು 1976ರ ನವೆಂಬರ್ 27ರಂದು ಸ್ಥಾಪನೆಯಾಯಿತು. ಸಂಘದ ದಾಖಲೆಯ ಪ್ರಕಾರ ಮೊದಲ ಅಧ್ಯಕ್ಷರು ${presidentName('madappa')}.`)}</p>
        <p>${t('The society provides crop loans, seeds and fertilisers to local farmers. It had 1,908 members in 2021–22 and marked its 50th anniversary in November 2026.','ಸಂಘವು ಸ್ಥಳೀಯ ರೈತರಿಗೆ ಬೆಳೆ ಸಾಲ, ಬಿತ್ತನೆ ಬೀಜ ಮತ್ತು ರಸಗೊಬ್ಬರ ಒದಗಿಸುತ್ತದೆ. 2021–22ರಲ್ಲಿ ಸಂಘಕ್ಕೆ 1,908 ಸದಸ್ಯರಿದ್ದರು. 2026ರ ನವೆಂಬರ್‌ನಲ್ಲಿ ಸಂಘಕ್ಕೆ 50 ವರ್ಷ ತುಂಬಿದವು.')}</p>
        <div class="row buttons"><a href="#services" class="btn gold">${label('services')}${icon('ArrowRight',18)}</a>${action('member',label('member'),'btn ghost')}</div>
      </div>
      <img src="${asset('maldare.jpg')}" alt="${t('Maldare branch building','ಮಾಲ್ದಾರೆ ಶಾಖೆಯ ಕಟ್ಟಡ')}" fetchpriority="high">
    </div>
  </section>`;
}
function people(){
  return `<section id="people" class="pale" aria-labelledby="people-title">
    <div class="wrap section">
      <div class="row archive-head">
        <h2 id="people-title">${t('Leadership and staff','ಆಡಳಿತ ಮತ್ತು ಸಿಬ್ಬಂದಿ')}</h2>
        ${action('team',label('team')+icon('ArrowRight',17),'text-link')}
      </div>
      <div class="people-grid">
        <div id="leadership">${portraits()}</div>
        <section id="directors" aria-labelledby="directors-title">
          <h3 id="directors-title">${label('directors')}</h3>
          <ul>${directors.map(name=>`<li>${t(...name)}</li>`).join('')}</ul>
        </section>
        ${staffGallery()}
      </div>
      ${presidentGallery()}
    </div>
  </section>`;
}
function rates(){
  const {deposits,loans}=interestRates;
  const percent=value=>value.toFixed(2)+'%';
  const calculatorLink=key=>action(key,label(key)+icon('ArrowUpRight',16),'text-link');
  return `<section id="rates" aria-labelledby="rates-title" class="wrap">
    <div class="row finance-heading">
      <div>
        <h2 id="rates-title">${label('rates')}</h2>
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
// Decode embedded documents and videos only on the page that uses them.
const mediaLinks=new Map();
function mediaLink(file){
  if(!bundled)return asset(file);
  if(!mediaLinks.has(file)){
    const [header,data]=asset(file).split(',');
    let bytes;
    if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(data);
    else{
      const binary=atob(data);
      bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    }
    const type=header.slice(5,header.indexOf(';'));
    mediaLinks.set(file,URL.createObjectURL(new Blob([bytes],{type})));
  }
  return mediaLinks.get(file);
}
function pageTitle(key){
  return `<div class="report-title"><div class="wrap">
      <a href="${homeLink('home')}">${icon('ArrowLeft',17)}${label('home')}</a>
      <h1 id="${key}-title">${label(key)}</h1>
    </div></div>`;
}
function eventGallery(){
  let index=0;
  const video=mediaLink('board-meeting.mp4');
  return `<section id="events" aria-labelledby="events-title">
    ${pageTitle('events')}
    <section class="wrap meeting" aria-labelledby="meeting-title" id="meeting">
      <div>
        ${eyebrow(t('Video','ವೀಡಿಯೊ'))}
        <h2 id="meeting-title">${label('meeting')}</h2>
        ${external(video,t('Open video','ವೀಡಿಯೊ ತೆರೆಯಿರಿ')+icon('ArrowUpRight',17),'text-link')}
      </div>
      <video controls playsinline preload="none" width="848" height="480" aria-labelledby="meeting-title"
        poster="${asset('board-meeting.jpg')}" src="${video}"></video>
    </section>
    <div class="wrap event-grid">
      ${eventRows.map((row,r)=>`<div class="event-row">
        ${row.map(({file,title,width,height})=>`<button class="event-photo" style="flex-grow:${width/height}" data-go="event-${index++}" aria-haspopup="dialog">
          <img src="${asset(file)}" alt="" width="${width}" height="${height}" loading="${r?'lazy':'eager'}">
          <span>${t(...title)}${icon('ArrowUpRight',19)}</span>
        </button>`).join('')}
      </div>`).join('')}
    </div>
  </section>`;
}
function showEvent(index){
  const photo=eventPhotos[index];
  const focus=modal.open?document.activeElement?.dataset.go:null;
  showDialog(t(...photo.title),`<div class="event-view" data-index="${index}">
    <img src="${asset(photo.file)}" alt="${t(...photo.title)}">
    <div class="row">
      ${iconBtn('previousEvent','ArrowLeft',t('Previous photo','ಹಿಂದಿನ ಚಿತ್ರ'))}
      <span aria-live="polite">${index+1} / ${eventPhotos.length}</span>
      ${iconBtn('nextEvent','ArrowRight',t('Next photo','ಮುಂದಿನ ಚಿತ್ರ'))}
    </div>
  </div>`);
  if(focus)modal.querySelector('[data-go="'+focus+'"]')?.focus({preventScroll:true});
}
function moveEvent(step){
  const index=Number(modal.querySelector('.event-view').dataset.index);
  showEvent((index+step+eventPhotos.length)%eventPhotos.length);
}
function pdfActions(file,title){
  const url=mediaLink(file);
  return `<div class="row report-actions">
    <a class="btn green" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${t('View PDF','PDF ವೀಕ್ಷಿಸಿ')} · ${title}">${t('View PDF','PDF ವೀಕ್ಷಿಸಿ')}${icon('ArrowUpRight',18)}</a>
    ${bundled || location.protocol!=='file:' ? `<a class="text-link" href="${url}" download="${file}" aria-label="${t('Download PDF','PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ')} · ${title}">${t('Download PDF','PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ')}</a>` : ''}
  </div>`;
}
function documentsPage(){
  return `<section id="documents" aria-labelledby="documents-title">
    ${pageTitle('documents')}
    <div class="wrap document-list">
      ${certificates.map(({file,icon:symbol,title,detail,pages:count})=>`<article class="document-row">
        <div class="document-symbol">${icon(symbol,30)}</div>
        <div>
          <h2>${t(...title)}</h2>
          <p>${t(...detail)}</p>
          <span class="document-format">PDF · ${count} ${t(count===1?'page':'pages',count===1?'ಪುಟ':'ಪುಟಗಳು')}</span>
        </div>
        ${pdfActions(file,t(...title))}
      </article>`).join('')}
    </div>
  </section>`;
}
function annualTable(){
  const crore=t('₹ crore','₹ ಕೋಟಿ');
  const columns=[
    {key:'turnover',name:t('Turnover','ವಹಿವಾಟು')},
    {key:'profit',name:t('Profit','ಲಾಭ')},
    {key:'workingCapital',name:t('Working capital','ಕಾರ್ಯನಿರತ ಬಂಡವಾಳ')}
  ];
  const peaks=columns.map(({key})=>Math.max(...annualFigures.map(row=>row[key])));
  return `<section id="turnover" aria-labelledby="turnover-title">
    <h2 id="turnover-title">${t('Annual financial summary','ವಾರ್ಷಿಕ ಹಣಕಾಸು ಸಾರಾಂಶ')}</h2>
    <table class="figures turnover" aria-labelledby="turnover-title" aria-describedby="profit-note">
      <thead><tr><th scope="col">${t('Financial year','ಹಣಕಾಸು ವರ್ಷ')}</th>
        ${columns.map(({name})=>`<th scope="col">${name}<small>${crore}</small></th>`).join('')}
      </tr></thead>
      <tbody>${annualFigures.map(row=>`<tr>
        <th scope="row">${row.year}</th>
        ${columns.map(({key},i)=>`<td><div class="turnover-value"><span aria-hidden="true" style="--share:${100*row[key]/peaks[i]}%"></span>${row[key].toFixed(2)}</div></td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>
    <p class="report-note" id="profit-note">${t('For 2025–26, the annual summary lists profit of ₹28.89 crore. The financial report lists net profit of ₹28,89,308.04.','2025–26ರ ವಾರ್ಷಿಕ ಸಾರಾಂಶದಲ್ಲಿ ಲಾಭ ₹28.89 ಕೋಟಿ ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ. ಹಣಕಾಸು ವರದಿಯಲ್ಲಿ ನಿವ್ವಳ ಲಾಭ ₹28,89,308.04 ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ.')}</p>
  </section>`;
}
function hospitals(){
  const {file,title,pages,kodaguPage}=hospitalDirectory;
  const kodaguUrl=mediaLink(file)+'#page='+kodaguPage;
  return `<section id="hospitals" aria-labelledby="hospitals-title">
    ${pageTitle('hospitals')}
    <div class="wrap document-list">
      <article class="document-row">
        <div class="document-symbol">${icon('FileText',30)}</div>
        <div>
          <h2>${t('Hospital directory by district','ಜಿಲ್ಲಾವಾರು ಆಸ್ಪತ್ರೆಗಳ ಪಟ್ಟಿ')}</h2>
          <p>${t('Hospital names, addresses, phone numbers and email addresses.','ಆಸ್ಪತ್ರೆಗಳ ಹೆಸರು, ವಿಳಾಸ, ದೂರವಾಣಿ ಸಂಖ್ಯೆ ಮತ್ತು ಇಮೇಲ್ ವಿಳಾಸ.')}</p>
          <span class="document-format">PDF · ${pages} ${t('pages','ಪುಟಗಳು')} · ${t('Created May 2023','ಮೇ 2023ರಲ್ಲಿ ರಚಿಸಲಾಗಿದೆ')}</span>
        </div>
        ${pdfActions(file,t(...title))}
      </article>
      <div class="row hospital-local">
        <a class="text-link" href="${kodaguUrl}" target="_blank" rel="noopener noreferrer">${t('Kodagu hospitals · Page '+kodaguPage,'ಕೊಡಗಿನ ಆಸ್ಪತ್ರೆಗಳು · ಪುಟ '+kodaguPage)}${icon('ArrowUpRight',16)}</a>
        <p>${t('Call the hospital to confirm current participation before visiting.','ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಆಸ್ಪತ್ರೆಯು ಈಗಲೂ ಯೋಜನೆಯಡಿ ಸೇವೆ ನೀಡುತ್ತದೆಯೇ ಎಂದು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.')}</p>
      </div>
      ${navigator.pdfViewerEnabled? `<iframe class="directory-preview" title="${t(...title)}" src="${kodaguUrl}" loading="lazy"></iframe>`:''}
    </div>
  </section>`;
}
function statements(){
  return `<section id="statements" aria-labelledby="statements-title">
    ${pageTitle('statements')}
    <div class="wrap report-body">
      ${financialStatements.map(({year,file,tables,note})=>`<article>
        <div class="row report-file">
          <div>
            ${eyebrow(t('Financial year','ಹಣಕಾಸು ವರ್ಷ')+' '+year)}
            <h2>${t('Financial report','ಹಣಕಾಸು ವರದಿ')}</h2>
          </div>
          ${pdfActions(file,label('statements')+' '+year)}
        </div>
        <div class="report-tables">
          ${tables.map(({title,rows})=>`<table class="figures">
            <caption>${t(...title)}</caption>
            <thead><tr><th scope="col">${t('Item','ವಿವರ')}</th><th scope="col">${t('Amount (₹)','ಮೊತ್ತ (₹)')}</th></tr></thead>
            <tbody>${rows.map(([en,ka,value])=>`<tr><th scope="row">${t(en,ka)}</th><td>${value}</td></tr>`).join('')}</tbody>
          </table>`).join('')}
        </div>
        ${note?`<p class="report-note">${t(...note)}</p>`:''}
      </article>`).join('')}
      <p>${t('For other financial years, call the Maldare branch.','ಇತರ ಹಣಕಾಸು ವರ್ಷಗಳ ವರದಿಗಳಿಗಾಗಿ ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ.')} ${call(phone,'text-link')}</p>
      ${annualTable()}
    </div>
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
if(!subpage)for(const event of ['online','offline'])window.addEventListener(event,()=>{$('.map').innerHTML=areaMap()});
function footer(){
  return `<footer><div class="wrap"><div class="row footer-links">${logo()}<a href="${homeLink('rates')}">${label('rates')}</a>${pageLinks('')}<a class="icon-btn" href="#home" aria-label="${label('home')}">${icon('ArrowUp')}</a></div>
    <div class="copyright">© ${new Date().getFullYear()} ${label('full')}</div>
  </div></footer>`;
}
function updateNav(){
  if(subpage)return;
  const marker=$('header').getBoundingClientRect().bottom+16;
  const current=['contact','rates','services','people'].find(key=>$('#'+key).getBoundingClientRect().top<=marker)||'home';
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
  const player=$('#meeting video');
  document.documentElement.lang=kn?'kn':'en-IN';
  document.documentElement.style.fontSize=(100+size*10)+'%';
  document.title=(subpage?label(subpage)+' | ':'')+label('full')+' | '+t('Kodagu','ಕೊಡಗು');
  const pageViews={events:eventGallery,statements,hospitals,documents:documentsPage};
  const body=subpage?pageViews[subpage]():about()+people()+serviceSection()+rates()+contact();
  page.innerHTML=header()+`<main id="main">${body}</main>`+footer();
  if(player)$('#meeting video').replaceWith(player);
  if(!subpage)products();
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
function showTeam(){
  showDialog(label('team'),`<div class="portraits">${portraits()}</div><p>${t('Contact the branch for the latest board and staff list.','ಮಂಡಳಿ ಮತ್ತು ಸಿಬ್ಬಂದಿಯ ಇತ್ತೀಚಿನ ಪಟ್ಟಿಗಾಗಿ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.')}</p>
    <dl>
      <dt>${label('directors')}</dt><dd>${directors.map(name=>t(...name)).join(', ')}</dd>
      ${branchStaff.map(({role,name})=>`<dt>${t(...role)}</dt><dd>${t(...name)}</dd>`).join('')}
    </dl>
    ${action('staff',t('View staff photos','ಸಿಬ್ಬಂದಿಯ ಭಾವಚಿತ್ರಗಳನ್ನು ನೋಡಿ')+icon('ArrowRight',17),'text-link staff-link')}`);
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
  items.push(['rates',label('rates'),[...names.rates,...interestRates.loans.flatMap(row=>row.slice(0,2)),'loan deposit fixed FD interest rates senior citizens ಬಡ್ಡಿ ದರ ಸಾಲ ಠೇವಣಿ ಹಿರಿಯ ನಾಗರಿಕರು'].join(' ')]);
  items.push(['statements',label('statements'),names.statements.join(' ')+' financial reports annual accounts balance sheet profit and loss PDF ಹಣಕಾಸು ವರದಿ ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಲಾಭ ಮತ್ತು ನಷ್ಟದ ಖಾತೆ']);
  items.push(['turnover',t('Turnover, profit and working capital','ವಹಿವಾಟು, ಲಾಭ ಮತ್ತು ಕಾರ್ಯನಿರತ ಬಂಡವಾಳ'),'annual turnover crore profit working capital financial summary ವಾರ್ಷಿಕ ವಹಿವಾಟು ಕೋಟಿ ಲಾಭ ಕಾರ್ಯನಿರತ ಬಂಡವಾಳ']);
  items.push(['hospitals',label('hospitals'),hospitalDirectory.title.join(' ')+' yeshasvini yeshaswini hospital directory Kodagu ಕೊಡಗು ಆಸ್ಪತ್ರೆ']);
  items.push(['events',label('events'),names.events.join(' ')+' events gallery photos pictures ಚಿತ್ರಗಳು '+eventPhotos.flatMap(photo=>photo.title).join(' ')]);
  items.push(['meeting',label('meeting'),names.meeting.join(' ')+' video recording ವೀಡಿಯೊ ವಿಡಿಯೋ ಸಭೆ']);
  items.push(['documents',label('documents'),[...names.documents,'license licenses certificates GST PDF ಪರವಾನಗಿ ಜಿಎಸ್‌ಟಿ',...certificates.flatMap(c=>[...c.title,...c.detail])].join(' ')]);
  items.push(['staff',label('staff'),[...names.staff,'photos portraits team ಸಿಬ್ಬಂದಿಯ ಭಾವಚಿತ್ರಗಳು',...branchStaff.flatMap(({name,role})=>[...name,...role])].join(' ')]);
  items.push(['directors',label('directors'),[...names.directors,...directors.flat()].join(' ')]);
  items.push(['leadership',t('Society leadership','ಸಂಘದ ನಾಯಕತ್ವ'),['leadership vice president CEO ನಾಯಕತ್ವ ಅಧ್ಯಕ್ಷರು ಉಪಾಧ್ಯಕ್ಷರು ವಲ್ಸರಾಜು valsaraju',...presidents[currentPresident],...vicePresident].join(' ')]);
  items.push(['about',t('History of the society','ಸಂಘದ ಇತಿಹಾಸ'),'history 1976 2026 ಇತಿಹಾಸ ಸ್ಥಾಪನೆ']);
  items.push(['presidents',label('presidents'),names.presidents.join(' ')+' gallery photos ಭಾವಚಿತ್ರಗಳು']);
  items.push(['terms',label('terms'),[...names.terms,'shri ಶ್ರೀ',...formerTerms.flatMap(([key])=>presidents[key])].join(' ')]);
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
  if(type==='event')return showEvent(Number(id));
  if(key==='previousEvent'||key==='nextEvent')return moveEvent(key==='previousEvent'?-1:1);
  if(key==='previousPortrait'||key==='nextPortrait')return movePortrait(key==='previousPortrait'?-1:1);
  if(modal.open)modal.close();
  if(key==='close')return;
  if(key==='meeting'){location.href=sectionLink('events')+'#meeting';return}
  if(key==='turnover'){location.href=sectionLink('statements')+'#'+key;return}
  if(Object.hasOwn(pages,key)){location.href=sectionLink(key);return}
  if(subpage&&key==='visit'){location.href=homeLink('contact');return}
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
  if(data.go)go(data.go,element);
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('keydown',e=>{
  if(modal.open && modal.querySelector('.event-view') && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    return moveEvent(e.key==='ArrowLeft'?-1:1);
  }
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
function legacyStatementLink(){
  if(location.hash==='#statements')location.replace(sectionLink('statements'));
  if(location.hash==='#yashaswini')location.replace(sectionLink('hospitals'));
}
legacyStatementLink();
window.addEventListener('hashchange',legacyStatementLink);
