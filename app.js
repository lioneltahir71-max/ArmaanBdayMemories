/* Memories ka Ghar · Armaan's birthday diary
   A flipbook: two pages side by side on wide screens, one page at a time on phones. */
(() => {
'use strict';

/* ================================================================ data */
const BIRTHDAY = Date.parse('2026-12-31T00:00:00+05:30');
// the countdown sheet: new days go there (shared as "anyone with the link can view")
const SHEET_ID = '1kY9ic17Bm3Qc9ZmZMarL0rVrNfxB-B770NI8Btyku28';
// add ?preview to the address to see the midnight pages early
const PREVIEW = /[?&#]preview\b/.test(location.search + location.hash);
let unlocked = PREVIEW || Date.now() >= BIRTHDAY;
const ONLINE = /^https?:$/.test(location.protocol);
const A = p => (window.__ASSETS && __ASSETS[p]) || 'assets/' + p;
const postURL = (u, id) => id ? `https://x.com/${u}/status/${id}` : `https://x.com/${u}`;

// The birthday countdown (CD) his friends posted on X, one per day, with Armaan's replies
const WISHES = [
  {n:'Nikita',   h:'nikki_slyyy',     id:'2127470418042986514', d:30, w:'May your story unfold with grace, your dreams find their direction, and your heart always have somewhere safe to rest.', r:'Thank you so much Nikky 🍀 Really blessed to have a loyal and supportive friend like you in my circle. I\'m always here for you too. ~ Your Bestie Armaan (Gujju)'},
  {n:'Nikhil',   h:'RajputNikh82839', id:'2127832663251988793', d:29, w:'May time bring you beautiful revelations, unforgettable memories, and blessings that make every chapter worthwhile.', r:'Thank you so much.. Chhote ❤️ Keep shining Rockstar Nikhil.. you\'re really talented and I\'m glad to have you in my circle. 🫂🧿'},
  {n:'Praveen',  h:'impraveen1998',   id:'2128195233402044867', d:28, w:'May you always find sunshine after difficult days, hope in uncertain moments, and happiness in the simplest corners of life.', r:'Thank you so much G.O.A.T 🐐 Missing your presence and fun banter in our GC.. do join us whenever you get time. 🫂🤍'},
  {n:'Utkarsh',  h:'reekabiraa',      id:'2128561156860358686', d:27, w:'May you collect beautiful moments, genuine connections, and countless blessings worth being grateful for.', r:'Thank you so much.. Buddy ❤️ Really means a lot. Grateful to have you around. Stay blessed always Utkarsh 🫂'},
  {n:'Vincenzo', h:'Ricksanchech',    id:'2128919796859420731', d:26, w:'May Allah keep your mind open to learning, your heart humble enough to grow, and your soul wise enough to recognise life\'s lessons.', r:'Ameen.. JazakAllah Khair Brother 💜 Always keep growing and shining. Much love, mystic Bhaijaan 🫂🤍'},
  {n:'Kaisuuu',  h:'iamkaixx',        id:'2129284845339906224', d:25, w:'May life introduce you to versions of happiness you haven\'t even imagined, and may every new chapter feel like a beautiful plot twist.', r:'Thank you so much Kaisuuu ❤️ That\'s such a beautiful wish. Stay blessed always buddy 🫂🤍'},
  {n:'Queen',    h:'QueenBatool_',    id:'2129644718258811011', d:24, w:'May you always find magic in ordinary days, strength in difficult moments, and beauty in every little beginning.', r:'Thank you so much Batool 🧸 May life always bring you happiness, strength and beautiful little surprises. ⭐'},
  {n:'Marcas',   h:'HAVELIPEAACHAL',  id:'2130011333353754639', d:23, w:'May Allah write the beautiful stories in your destiny, protect your peace, and bless you beyond everything you\'ve ever imagined.', r:'Ameen.. JazakAllah Khair mere bhai ❤️ Really grateful to have a brother like you in my life. Much love Jigri 🫂🤍'},
  {n:'Talib',    h:'talibunfiltered', id:'2130388666271072527', d:22, w:'May Allah make your character stronger than your circumstances, and your happiness deeper than anything words can express.', r:'One of the best things to happen during BB-20 was finding you through the Aasif Khan fandom. Grateful for this unexpected brotherhood. 🫂❤️'},
  {n:'Moin',     h:'Spartan7374',     id:'2130734797731574245', d:21, w:'May your days bloom with happiness, your path shine with Noor, and your prayers find their most beautiful answers. Ameen 🤲', r:'Ameen Bhai 💜 Your words carry so much warmth. JazakAllah Khair for keeping me in your duas. Shukriya Moin Bhai 🫂'},
  {n:'Fardan',   h:'DevilxZain',      id:'2131097476119847106', d:20, w:'May Allah turn your quiet struggles into loud victories and your smallest hopes into extraordinary blessings.', r:'Ameen Bhai 🤲 May we both always have reasons to say Alhamdulillah. Shukriya Fardaan Bhaijaan 🫂🧿💜'},
  {n:'Aanchal',  h:'aanchal_sh28148', id:'2131459718296240409', d:19, w:'May every destined door open with ease, every prayer find its answer, and every path lead to something beautiful.', r:'Thank you so much Aanchal 🤘🏻 Wishing you the same and so much more. Sending lots of blessings ✨'},
  {n:'Ayan',     h:'Mr_AYAN__KHAN_7', id:'2131819388005482855', d:18, w:'May Allah weave golden possibilities into your unwritten chapters and make every tomorrow a reflection of His endless mercy.', r:'Ameen.. Bhai ❤️ Such beautiful words, dil se. Much love Ayaan 🫂❤️ Shukriya mere bhai.'},
  {n:'Jatin',    h:'your_jatiin',     id:'2132182903824224428', d:17, w:'May your kindness leave footprints, your dreams create horizons, and your life tell a story worth remembering.', r:'Thank you so much Don ❤️ May life always give you reasons to smile, dreams worth chasing and beautiful memories to look back on.'},
  {n:'Introvert',  h:'Im_Introvert17',  id:'2132547799434563603', d:16, w:'May Allah grant you a life where miracles feel familiar, gratitude comes effortlessly, and barakah knows no boundaries.', r:''},
  {n:'Tinni',      h:'hereee_tinni',    id:'2132907364433187187', d:15, w:'May the universe reserve its most beautiful surprises for you, and may your future outshine every dream you\'ve ever held close.', r:'Thankyou Tinni 🧿'},
  {n:'Muskaan',    h:'arreysunooo',     id:'2133269173879083260', d:14, w:'May time gift you deeper wisdom, gentler days, lasting fulfilment and a life rich in meaning.', r:''},
  {n:'Arshad',     h:'OPXLEGACY',       id:'2133632764176109918', d:13, w:'May Allah embroider your destiny with serenity and crown your tomorrows with unimaginable grace.', r:''},
  {n:'Anany',      h:'AnanySharmi1i8',  id:'2133999000802243002', d:12, w:'May your journey be adorned with rare joys, meaningful discoveries and a happiness so profound that even words fall short.', r:'🫂🧿❤️'},
  {n:'Geetanjali', h:'GeetanjaliPanw9', id:'2134355587215262076', d:11, w:'May your life be a masterpiece of unexpected blessings, profound peace, and happiness that needs no explanation.', r:''},
  {n:'Alyyan',     h:'__Alyyan',        id:'2134718519573102961', d:10, w:'May Allah gild your fate with celestial blessings and let your unwritten chapters shimmer with divine grace.', r:''},
  {n:'Mariya',     h:'bibliophile_335', id:'2135087296131301732', d:9,  w:'Khuda tumhe itna kamiyab kare ki tum uske bando ke liye ek wasila bano. Meri ankhein tumhe, har daur me hasta hua dekhe. Ameen', r:'Shukriya Mariya diii 🧿💜'},
  {n:'Nabeel',     h:'Nabeel_Tweet_s',  id:'2135449714833416475', d:8,  w:'May Allah orchestrate serendipities in your favour and transform the quietest whispers of your soul into magnificent blessings.', r:''},
  {n:'Saahil',     h:'Tha_WolfxN',      id:'2135807022419603883', d:7,  w:'May Allah turn your unspoken hopes into divine encounters and adorn your existence with blessings beyond the language of words.', r:''},
  {n:'Draksha',    h:'DrakshaAli',      id:'2136167807872327797', d:6,  w:'May serendipity grace your journey, fruition crown your dreams, and endless blessings enrich your existence.', r:''},
  {n:'Amit',       h:'Pandit_123bu',    id:'2136530629210870065', d:5,  w:'May God reward the parts of your journey that nobody witnessed and bless you with the happiness you never knew how to ask for.', r:''},
  {n:'Sana',       h:'siza_sana',       id:'2136897942510571791', d:4,  w:'Arz kiya hai... Dur se dekha to samandar nazar aya, pass jake dekha to Bandar tha 🐒😭 Armaan = 🐒💀', r:''},
  {n:'Pranav',     h:'Pdevilx64251513', id:'2137263191453515949', d:3,  w:'May Allah transform your aspirations into milestones and your existence into a beautiful testament of blessings.', r:''},
  {n:'Tahir',      h:'King_Messi_010',  id:'2137619022690804090', d:2,  w:'May your destiny transcend every expectation and your life become a masterpiece of beautifully unforeseen possibilities.', r:''},
  {n:'Naziya',     h:'naaazzz31',       id:'2137979534175814050', d:1,  w:'May your presence always be celebrated, your kindness remembered, and your life blessed with a thousand beautiful surprises 🤍👑🐯', r:''},
];
const HB = 'HBDARMAAN';
const POSTS = {
  signal:{u:HB,id:'2129136332077416859'}, ep1:{u:HB,id:'2129456198730867116'}, ep2:{u:HB,id:'2129547698793820328'}, ep3:{u:HB,id:'2129861041886732465'},
  file001:{u:HB,id:'2129990750637269393'}, result:{u:'Armaan_Xverse',id:'2130567219914662007'}, anomaly:{u:HB,id:'2130591579408929114'},
  file002:{u:HB,id:'2130880632553382245'}, file003:{u:HB,id:'2132201170756374957'}, gussa:{u:HB,id:'2132080598508310732'}, replies:{u:HB,id:'2131721802686844946'},
  r1:{u:HB,id:'2130900988383187201'}, r2:{u:HB,id:'2131025833737490820'}, r3:{u:HB,id:'2131245582622900575'}, r4:{u:HB,id:'2131376760449339525'},
  r5:{u:HB,id:'2131599880028368943'}, r6:{u:HB,id:'2131743538450968913'}, r7:{u:HB,id:'2131958198386954518'}, r8:{u:HB,id:'2132106737226539486'},
  mel1:{u:HB,id:'2132337614242066443'}, mel2:{u:HB,id:'2132708745691975834'}, mel3:{u:HB,id:'2132837885481247013'}, mel4:{u:HB,id:'2132927857089520107'}, mel5:{u:HB,id:'2133077443259060296'},
  day10:{u:HB,id:'2134874671212540308'},
  aw0:{u:HB,id:'2135057605173403808'}, aw1:{u:HB,id:'2135225551921279005'}, aw2:{u:HB,id:'2135400984281219498'}, aw3:{u:HB,id:'2135586128036274296'}, aw4:{u:HB,id:'2135963498157097280'}, aw5:{u:HB,id:'2136084323350786408'}, day5:{u:HB,id:'2136783061862035954'},
  aw6:{u:HB,id:'2136369593237274977'}, aw7:{u:HB,id:'2136447099671900198'}, aw8:{u:HB,id:'2136765276364652847'}, aw9:{u:HB,id:'2137060628028338515'}, aw10:{u:HB,id:'2137171228486234455'},
  file6:{u:HB,id:'2137488716696621324'}, exec:{u:HB,id:'2137627242318684173'}, file000:{u:HB,id:'2137980720933118390'},
  ink1:{u:HB,id:'2133776303069466764'}, ink2:{u:HB,id:'2134136761475588222'}, ink3:{u:HB,id:'2134511128718004576'}, ink4:{u:HB,id:'2134644004264333443'}, ink5:{u:HB,id:'2134885895543361640'}
};
const PFP_LIVE = {
  Armaan_Xverse:'2095668803627864064/0CQdDu8P', King_Messi_010:'2067195904898285568/KzII_Nmx', nikki_slyyy:'2120493355520126976/PS_J0nPy',
  RajputNikh82839:'2080961119758553088/-IcsUMFj', impraveen1998:'2069419853879160832/u5zliPwB', reekabiraa:'2106411122345824257/tDkx1Lrc',
  Ricksanchech:'2113641922938208257/X3smO2I3', iamkaixx:'2132175485065150464/IlfWmnxc', QueenBatool_:'2128481302307581952/nnEewwjO',
  HAVELIPEAACHAL:'2129639006992318464/i-qRQaJm', talibunfiltered:'2121324723942612992/SRY762Ww', Spartan7374:'2128364972711587840/v2vBYPdP',
  DevilxZain:'2117615763846828033/Uqs8FR7Y', aanchal_sh28148:'2107990772482240512/ucCycOi6', Mr_AYAN__KHAN_7:'2096618044198195200/SnVynyWi',
  your_jatiin:'2128147393829122048/sUB-VhJc',
  Im_Introvert17:'2114601565399232514/_pFhCaHR', hereee_tinni:'2014768759790280704/8jXaWt--', arreysunooo:'2132783501267312640/iXLuIz6k',
  OPXLEGACY:'2122026526183170049/E8C3O3sg', AnanySharmi1i8:'2130740032214626304/t1PKKfqY', GeetanjaliPanw9:'2072920435268984832/3ZH-lzd3',
  __Alyyan:'2131435906922078208/ecLeyMKP', bibliophile_335:'2132880498339065856/keqrKVYB', Nabeel_Tweet_s:'2123464237385433088/AkrAS-F2', Tha_WolfxN:'2066238095100702720/FC2n8g3Q', DrakshaAli:'1734393118093357056/SWfvGxCv', Pandit_123bu:'2072896301457625088/gOotIzA9', siza_sana:'2130955232100360192/9gLkMOqs', Pdevilx64251513:'1894790656167399424/Ix1Kk2xh'
};


/* ============================================================= helpers */
const ICON = {"arrow": "<svg class=\"ic \" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z\"/></svg>", "x": "<svg class=\"ic \" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z\"/></svg>", "cal": "<svg class=\"ic \" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z\"/></svg>", "heart": "<svg class=\"ic \" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z\"/></svg>", "book": "<svg class=\"ic \" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z\"/></svg>"};
// emoji drawn the way X draws them (Twemoji), not the phone's own set
const EMO_RE = /\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})*(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})*)*/gu;
const emoCode = m => { const cps = [...m].map(c => c.codePointAt(0).toString(16)); return (m.includes('\u200D') ? cps : cps.filter(c => c !== 'fe0f')).join('-'); };
const emoHTML = html => html.replace(EMO_RE, m => { const c = emoCode(m); return `<img class="emo" alt="${m}" draggable="false" data-c="${c}" src="${A(`emoji/${c}.svg`)}">`; });
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const dayDate = d => new Date(Date.UTC(2026, 11, 31 - d));
const WD = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const wait = ms => new Promise(r => setTimeout(r, ms));
const nameOf = h => h === 'Armaan_Xverse' ? 'Armaan' : h === 'King_Messi_010' ? 'Tahir' : (WISHES.find(w => w.h === h) || {n: h}).n;
// a real profile picture: saved copy first, then the live one from X, then X via unavatar, the initial only as a last resort
const pfpImg = h => `<img alt="" decoding="async" src="${A(`pfp/${h}.jpg`)}" data-h="${h}">`;
const av = (h, cls = '', style = '') => `<span class="av ${cls}" data-i="${esc(nameOf(h)[0])}" style="${style}">${pfpImg(h)}</span>`;
document.addEventListener('error', e => {
  const im = e.target; if (!(im instanceof HTMLImageElement) || !(im.dataset.h || im.dataset.c)) return;
  const h = im.dataset.h, p = PFP_LIVE[h], k = +(im.dataset.k || 0);
  im.dataset.k = k + 1;
  if (im.classList.contains('emo')) { if (k === 0) im.src = `https://cdn.jsdelivr.net/gh/jdecked/twemoji@latest/assets/svg/${im.dataset.c}.svg`; else im.replaceWith(document.createTextNode(im.alt)); return; }
  if (k === 0 && p) im.src = `https://pbs.twimg.com/profile_images/${p}_400x400.jpg`;
  else if (k <= 1) im.src = `https://unavatar.io/x/${h}?fallback=false`;
  else { const w = im.closest('.av,.pola,.oval,.wp'); if (w) w.classList.add('noimg'); im.remove(); }
}, true);
const tape = (cls, css) => `<i class="tape ${cls}" style="${css}"></i>`;

/* ============================================================== pages */
const page = (cls, inner, attrs = '') => `<div class="page ${cls}" ${attrs}><div class="pg">${inner}</div></div>`;
const coverPage = () => page('cover', `<i class="frame-g"></i><i class="corner a"></i><i class="corner b"></i><i class="corner c"></i><i class="corner d"></i>
  <p class="k">a birthday diary</p><div class="ring">${av('Armaan_Xverse')}</div><h2>Memories ka Ghar</h2><p class="sub">for Armaan, from his X family 🫂</p><p class="dt">31 · 12 · 2026</p>`);
const backCover = () => page('backcover', `<i class="frame-g"></i><p><b>to be continued…</b>#HBDArmaan · 31 · 12 · 2026</p>`);
const intro = () => page('intro', `<p class="bism" lang="ur" dir="rtl">بسم اللہ الرحمن الرحیم</p>
  <p class="belongs">this diary belongs to</p><p class="name">Armaan</p>
  <div class="oval">${pfpImg('Armaan_Xverse')}</div>
  <p class="facts">on X since February 2020 · 28.2K posts · one Gujju heart</p>
  <p class="note">Bhai, 1 December se roz ek dost, ek poster aur ek dua. Sab yahan sambhal ke rakha hai, tere liye ❤️</p>
  <p class="sig">~ teri X family</p>`);
const doodles = {
  cal: '<svg class="doodle" viewBox="0 0 120 56"><path d="M34 8h52v42H34zM34 18h52M48 4v8M72 4v8M44 28h6M57 28h6M70 28h6M44 38h6M57 38h6"/><path d="M68 40l3 3 7-7"/></svg>',
  clock: '<svg class="doodle" viewBox="0 0 120 56"><circle cx="60" cy="28" r="22"/><path d="M60 14v14l9 6M20 28h10M90 28h10"/></svg>',
  file: '<svg class="doodle" viewBox="0 0 120 56"><path d="M38 10h18l6 6h22v32H38z"/><path d="M46 30h30M46 38h20"/></svg>',
  cake: '<svg class="doodle" viewBox="0 0 120 56"><path d="M36 50h48V30H36zM36 38c8 4 16-4 24 0s16-4 24 0M48 30v-8M60 30v-8M72 30v-8M48 18c2-3 0-5 0-5M60 18c2-3 0-5 0-5M72 18c2-3 0-5 0-5"/></svg>'
};
const chapter = (n, title, sub, dd, faces, unlock) => page('chapter', `<p class="num">${n}</p><h3>${title}</h3><p class="sub">${sub}</p>${doodles[dd] || ''}
  ${faces ? `<div class="faces">${faces.map(h => av(h)).join('')}</div>` : ''}`, unlock ? `data-unlock="${unlock}"` : '');
function dayPage(w) {
  const dt = dayDate(w.d), len = w.w.length;
  return page('day', `<p class="date">${WD[dt.getUTCDay()]},<br>${dt.getUTCDate()} December<small>2026</small></p>
    <div class="stamp"><b>${w.d}</b><span>${w.d === 1 ? 'day left' : 'days left'}</span></div>
    <figure class="pola" style="--r:${(rnd() * 5 - 4).toFixed(1)}deg">${tape(['', 'p', 'g'][w.d % 3], '')}<div class="ph">${pfpImg(w.h)}</div><figcaption class="nm">${esc(w.n)}<small>@${esc(w.h)}</small></figcaption></figure>
    <div class="fromk"><span>a dua from</span><b>${esc(w.n)}</b><i>${ICON.heart}</i></div>
    <button class="vn" type="button" data-h="${esc(w.h)}" aria-label="Play ${esc(w.n)}'s voice note"><i class="pl"></i><span class="wave">${'<b></b>'.repeat(12)}</span><em>hear ${esc(w.n)}</em></button>
    <div class="track"><span>Day ${31 - w.d} of 30</span><p>${Array.from({length: 30}, (_, k) => `<i class="${k < 31 - w.d ? 'on' : ''}${k === 30 - w.d ? ' now' : ''}"></i>`).join('')}</p></div>
    <p class="dua" data-sig="~ ${esc(w.n)}, ${dt.getUTCDate()} Dec" style="--fs:${len > 135 ? 6.4 : len > 112 ? 6.9 : 7.4}cqw">“${esc(w.w)}”</p>`);
}
// one friend, one page: their photo, their dua, their real post, and Armaan's reply stuck on it
function friendPage(w) {
  const dt = dayDate(w.d), len = w.w.length;
  const shot = w.img === false
    ? `<div class="tcard"><span class="who">${av(w.h)}<b>${esc(w.n)}<small>@${esc(w.h)}</small></b></span><p>${esc(w.w)}</p><span class="tl">#HBDArmaan · ${w.d === 1 ? '1 day left' : w.d + ' days left'}</span></div>`
    : `<img alt="${esc(w.n)}'s countdown post on X" decoding="async" src="${A(`posts/cd-${w.h}.webp`)}">`;
  const rs = !w.r ? 0 : w.r.length > 130 ? 3.7 : w.r.length > 95 ? 4 : 4.3;
  return page('friend' + (w.r ? ' has-reply' : ''), `
    <div class="stamp"><b>${w.d}</b><span>${w.d === 1 ? 'day left' : 'days left'}</span></div>
    <div class="who">
      <figure class="pola" style="--r:${(rnd() * 5 - 4).toFixed(1)}deg">${tape(['', 'p', 'g'][w.d % 3], '')}<div class="ph">${pfpImg(w.h)}</div></figure>
      <div class="meta"><p class="date">${WD[dt.getUTCDay()]}, ${dt.getUTCDate()} December</p>
        <span class="k">a dua from</span><b class="name">${esc(w.n)}</b><span class="hd">@${esc(w.h)} · Day ${31 - w.d} of 30</span>
        <button class="vn" type="button" data-h="${esc(w.h)}" aria-label="Play ${esc(w.n)}'s voice note"><i class="pl"></i><span class="wave">${'<b></b>'.repeat(12)}</span></button>
      </div>
    </div>
    <p class="dua" style="--fs:${len > 135 ? 4.5 : len > 112 ? 4.8 : 5.1}cqw">“${esc(w.w)}”<span class="sig">~ ${esc(w.n)}</span></p>
    <div class="print"><div class="sheet" style="--r:${(rnd() * 2 - 1).toFixed(1)}deg">${tape('', '')}${shot}</div>
      ${w.r ? `<div class="sticky" style="--sr:${(rnd() * 3 - 2.5).toFixed(1)}deg"><span class="who">${av('Armaan_Xverse')}Armaan replied</span><p style="--rs:${rs}cqw">${esc(w.r)}</p></div>` : ''}</div>
    <a class="onx" href="${postURL(w.h, w.id)}" target="_blank" rel="noopener">${ICON.x}<span>open ${esc(w.n)}'s post</span>${ICON.arrow}</a>`, `data-tid="${w.id}"`);
}
// when the friends don't fill the last spread: tomorrow's page, waiting
function nextFriendPage(d) {
  const dt = dayDate(d);
  return page('friend next', `<div class="stamp"><b>${d}</b><span>days left</span></div>
    <div class="who"><figure class="pola blank" style="--r:-2deg">${tape('g', '')}<div class="ph"><span>?</span></div></figure>
      <div class="meta"><p class="date">${WD[dt.getUTCDay()]}, ${dt.getUTCDate()} December</p><span class="k">a dua from</span><b class="name">…</b><span class="hd">Day ${31 - d} of 30</span></div></div>
    <p class="dua soon">Kal ka poster abhi ban raha hai 👀 kal aana.</p>`);
}
function postPage(img, url, cap, sub, reply, card) {
  const tid = (url.match(/status\/(\d+)/) || [])[1] || '';
  const inner = img ? `<img alt="" decoding="async" src="${A(img)}">`
    : `<div class="tcard"><span class="who">${av(card.h)}<b>${esc(card.n)}<small>@${esc(card.h)}</small></b></span><p>${esc(card.t)}</p><span class="tl">#HBDArmaan · ${card.d} days left</span></div>`;
  return page('post' + (reply ? ' has-reply' : '') + (img ? '' : ' textonly'), `<p class="cap">${cap}${sub ? `<small>${sub}</small>` : ''}</p>
    <div class="print"><div class="sheet" style="--r:${(rnd() * 2.4 - 1.2).toFixed(1)}deg">${tape('', '')}${inner}</div></div>
    ${reply ? `<div class="sticky"><span class="who">${av('Armaan_Xverse')}Armaan replied</span><p style="--rs:${reply.length > 130 ? 4.4 : 4.8}cqw">${esc(reply)}</p></div>` : ''}
    <a class="onx" href="${url}" target="_blank" rel="noopener">${ICON.x}<span>open the real post</span>${ICON.arrow}</a>`, `data-tid="${tid}"`);
}
const story = (k, title, html) => page('story lined', `<p class="k">${k}</p><h4>${title}</h4>${html}`);
const roastBoard = (keys, n0) => page('roasts', `<h4>Guess the Roaster?<small>File 002 · roasts ${n0}–${n0 + 3}</small></h4>
  <div class="grid">${keys.map((k, i) => `<a href="${postURL(HB, POSTS[k].id)}" target="_blank" rel="noopener" style="--r:${[-2.5, 2, 1.5, -2][i]}deg"><img alt="" decoding="async" src="${A(`roast/${k}.webp`)}"><span>Roast No. ${n0 + i}</span></a>`).join('')}</div>`);
const unwritten = () => {
  const next = Math.min(...WISHES.map(w => w.d)) - 1;
  if (next < 1) return page('unwritten', `<h4>30 din, 30 duas ✅</h4><p>Sab tere liye, bhai.</p>
    <div class="faces">${WISHES.map(w => av(w.h)).join('')}</div>`);
  const slots = Array.from({length: next}, (_, i) => `<span>${next - i}<small>${dayDate(next - i).getUTCDate()} Dec</small></span>`).join('');
  return page('unwritten', `<h4>abhi aur pages aane baaki hain</h4><p>31 tak roz ek naya dost, naya poster, nayi dua.</p><div class="slots">${slots}</div>`);
};
const countdownPage = () => page('countdown', `<p class="k">jis raat ka wait hai</p><h4>31 December</h4>
  <div class="nums"><div style="--r:-3deg"><b id="cdD">--</b><span>days</span></div><div style="--r:2deg"><b id="cdH">--</b><span>hours</span></div><div style="--r:-1deg"><b id="cdM">--</b><span>minutes</span></div></div>
  <p class="when" id="cdNote">Thursday · raat 12 baje</p>`);
const sealedPage = () => page('sealed', `<p class="k">Chapter Four · the last pages</p>
  <div class="env"><i class="flap"></i><span class="seal">A</span></div>
  <h4>12 baje tak band</h4>
  <p>Ye pages 31 December raat 12 baje khud khulenge 🎂</p>
  <p class="left" id="sdT">opens in -- days</p>
  <a class="btn ghost" id="calBtn2" target="_blank" rel="noopener">${ICON.cal}<span>remind me at midnight</span></a>`, 'data-sealed="1"');
function heartPage() {
  const list = [...WISHES.map(w => w.h), 'King_Messi_010'], n = list.length;
  const pts = list.map((h, i) => {
    const t = Math.PI * 2 * i / n + Math.PI;
    const x = 16 * Math.sin(t) ** 3, y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return av(h, '', `left:${50 + x * 2.75}%;top:${46 + y * 2.9}%;--r:${(rnd() * 10 - 5).toFixed(1)}deg;--dl:${(.15 + i * .09).toFixed(2)}s`);
  }).join('');
  return page('heart', `<h4>hum sab ki taraf se</h4><div class="hz">${pts}${av('Armaan_Xverse', 'me', 'left:50%;top:44%;--dl:0s')}</div>
    <p class="note">${n} dost jo tere saath din gin rahe the ❤️</p>`, 'data-unlock="4"');
}
const wishPage = () => page('wish', `<h4>Happy Birthday, Armaan</h4>
  <p>Khush reh, aage badh, aur aise hi sabka “Bhai” bana reh. Har reply aur har dua ke liye thank you 🫂</p>
  <div class="btns"><a class="btn" id="wishBtn" target="_blank" rel="noopener">${ICON.x}<span>Wish Armaan on X</span></a><a class="btn ghost" id="calBtn" target="_blank" rel="noopener">${ICON.cal}<span>Add birthday to calendar</span></a><a class="btn ghost" href="https://x.com/HBDARMAAN" target="_blank" rel="noopener">${ICON.arrow}<span>Visit @HBDARMAAN</span></a></div>
  <p class="sig">${av('King_Messi_010')}with love, Tahir & your X family</p>
  <button class="again" id="againBtn" type="button">↺ read it again</button>`, 'data-unlock="4"');
const blank = () => page('blank', '');

// pages in reading order. After the cover they come in spreads: [left, right]
function buildPages() {
  const P = [coverPage()];
  const spread = (l, r) => P.push(l, r);
  spread(intro(), chapter('Chapter One', 'The Countdown', '1 December → 31 December<br>roz ek dost, ek poster, ek dua', 'cal', WISHES.map(w => w.h)));
  const F = WISHES.map(friendPage), low = Math.min(...WISHES.map(w => w.d));
  // @HBDARMAAN's own "10 days left" sits right after the friend of day 10
  const i10 = WISHES.findIndex(w => w.d === 10);
  if (i10 >= 0) F.splice(i10 + 1, 0, postPage('posts/day10.webp', postURL(HB, POSTS.day10.id), 'Only 10 days left 🎀', '21 December · @HBDARMAAN'));
  const i5 = WISHES.findIndex(w => w.d === 5);
  if (i5 >= 0) F.splice(i5 + 1 + (i10 >= 0 ? 1 : 0), 0, postPage('posts/day5.webp', postURL(HB, POSTS.day5.id), 'Only 5 days left 🎀', '26 December · @HBDARMAAN'));
  if (low > 1) F.push(nextFriendPage(low - 1));
  if (F.length % 2) F.push(blank());
  for (let i = 0; i < F.length; i += 2) spread(F[i], F[i + 1]);
  spread(unwritten(), chapter('Chapter Two', 'Beyond Time', 'ek story, episodes mein', 'clock', null, 1));
  spread(story('5 December · 2:20 pm', 'Future se ek signal', `<p>5 December ko ek naye account ne tujhe message kiya:</p>
    <blockquote>“I've come from your future. Some pieces are missing. Some voices are hidden. Some feelings were never said, only sung.”</blockquote>
    <p>Tune follow kiya, tujhe curiosity hui. Bas, wahin se shuru hua 😄</p>`),
    postPage('posts/signal.webp', postURL(HB, POSTS.signal.id), 'Sabse pehli post', '5 December'));
  spread(postPage('posts/ep1.webp', postURL(HB, POSTS.ep1.id), 'Episode 01 · The First Contact', '6 December'),
    postPage('posts/ep2.webp', postURL(HB, POSTS.ep2.id), 'Episode 02 · The Hidden Truth', '6 December'));
  spread(postPage('posts/ep3.webp', postURL(HB, POSTS.ep3.id), 'Episode 03 · The Final Protocol', '7 December · tere code se khula'),
    chapter('Chapter Three', 'The Files', 'game, roasts, gaane,<br>letters aur awards', 'file', null, 2));
  spread(story('File 001 · 7 December', 'The Memory Code', `<p>Puzzle pic kyun, jab poora game bana sakte hain?</p>
    <p>11 dost, 11 sawaal. Tujhe guess karna tha kisne kya pucha.</p>
    <p>Tune 11 ke 11, 1 minute 32 second mein solve kar diye. Best Friend Detective 🕵️</p>
    <blockquote>“So many memories and a fun little test of how well I know my people.” ~ Armaan</blockquote>`),
    postPage('posts/file001.webp', postURL(HB, POSTS.file001.id), 'File 001 · humara banaya game', '7 December'));
  spread(postPage('posts/result.webp', postURL('Armaan_Xverse', POSTS.result.id), 'Tera result, tere words mein', '9 December'),
    postPage('posts/anomaly.webp', postURL(HB, POSTS.anomaly.id), '…or did you?', 'The 90-second anomaly · 9 December'));
  spread(postPage('posts/file002.webp', postURL(HB, POSTS.file002.id), 'File 002 · The Unknown Roaster', '10 December'), roastBoard(['r1', 'r2', 'r3', 'r4'], 1));
  spread(roastBoard(['r5', 'r6', 'r7', 'r8'], 5), postPage('posts/file003.webp', postURL(HB, POSTS.file003.id), 'File 003 · The Unspoken Melodies', '14 December'));
  spread(story('File 003 · 14 → 16 December', 'Guess who dedicated the lyrics?', `<p>Naam nahi, sirf lyrics. Aur guess karne ka bas 1 chance.</p>
    <p>Har gaana kisi dost ne tere liye dedicate kiya tha.</p>
    <p>Ek din teesri post aayi extra “I love you” ke saath, aur tune mastermind pakad liya 😂</p>`),
    postPage('posts/mel1.webp', postURL(HB, POSTS.mel1.id), 'The Unspoken Melody Challenge begins', '14 December'));
  spread(postPage('posts/mel2.webp', postURL(HB, POSTS.mel2.id), 'Song two · “Ye ladka hai deewana”', '15 December · sahi guess ✅'),
    postPage('posts/mel3.webp', postURL(HB, POSTS.mel3.id), 'Song three · “Baadshah O Baadshah”', '15 December · Nikki thi'));
  spread(postPage('posts/mel4.webp', postURL(HB, POSTS.mel4.id), 'Song four · “I love you, my baby blue”', '16 December', 'I knew this was a little tricky prank 😂 Usually we get 02 posts a day but today a 3rd one came with an extra “I love you”? That was enough to give away the mastermind 😂 So my answer is Tahir Bhai. I love you more Bhai 💗'),
    postPage('posts/mel5.webp', postURL(HB, POSTS.mel5.id), 'Song five · “Sikka chale hai mere naam ka”', '16 December · Naziya thi'));
  spread(story('File 004 · 18 December →', 'The Ink', `<p>Gaanon ke baad aaye letters ✍️</p>
    <p>Haath se likhe, bina naam ke. Har ek ke end mein: <em>happy birthday in advance Armaan</em>.</p>
    <p>Handwriting dekh ke batana tha ki kisne likha.</p>`),
    postPage('posts/ink1.webp', postURL(HB, POSTS.ink1.id), 'Letter one · Guess the writer', '18 December', 'Naziya dii 🧿'));
  spread(postPage('posts/ink2.webp', postURL(HB, POSTS.ink2.id), 'Letter two', '19 December', 'Nikkita ✌🏻'),
    postPage('posts/ink3.webp', postURL(HB, POSTS.ink3.id), 'Letter three', '20 December', 'Pranav it\'s seems… Poetry type…'));
  spread(postPage('posts/ink4.webp', postURL(HB, POSTS.ink4.id), 'Letter four', '20 December · Mariya thi! tera guess galat 😂'),
    postPage('posts/ink5.webp', postURL(HB, POSTS.ink5.id), 'Letter five', '21 December', 'MuseSerene09 ✅'));
  spread(story('File 005 · 21 December →', 'The Night of Honours', `<p>Kuch log kabhi recognition nahi maangte… par deserve sabse zyada karte hain 💛</p>
    <p>Har din ek award, dil se likha hua. Naam kisi ka nahi.</p>
    <p>Award kisne diya, ye tujhe guess karna tha 🏆</p>`),
    postPage('posts/aw0.webp', postURL(HB, POSTS.aw0.id), 'File 005 unlocked', '21 December', 'Bhaiii u guys are making me speechless all over again... Never expected this much love and appreciation. What a beautiful surprise 🫂 excited af :('));
  spread(postPage('posts/aw1.webp', postURL(HB, POSTS.aw1.id), 'The Forever Bhai Award', '22 December', 'The Forever ♾️ Bhai has to be Alyyan Bhai, no second thoughts 🧿'),
    postPage('posts/aw2.webp', postURL(HB, POSTS.aw2.id), 'Gaali Samrat Award 😂', '22 December', 'This level of uniqueness and that kind of twist? I can think of only one person... Tahir Bhai 😂❤️ PS: He\'s my guru 🧿🤝'));
  spread(postPage('posts/aw3.webp', postURL(HB, POSTS.aw3.id), 'Most Amazing Guiding Soul Award', '23 December', 'NIKHIL 🧿'),
    postPage('posts/aw4.webp', postURL(HB, POSTS.aw4.id), 'The Expect the Unexpected Award', '24 December · Absolutely Perfect Answer 💯', '@siza_sana'));
  spread(postPage('posts/aw5.webp', postURL(HB, POSTS.aw5.id), 'Always Available for Help Award', '25 December', 'NIKHIL 🤘🏻'),
    postPage('posts/aw6.webp', postURL(HB, POSTS.aw6.id), 'The Gentle Gravity Award', '25 December', 'Naziya diii 🧿💜'));
  spread(postPage('posts/aw7.webp', postURL(HB, POSTS.aw7.id), 'The Pure Soul Award', '25 December', 'Saahil @Tha_WolfxN'),
    postPage('posts/aw8.webp', postURL(HB, POSTS.aw8.id), 'Most Dedicated Person Award', '26 December · Correct ✅', 'DRAKSHA ✨'));
  spread(postPage('posts/aw9.webp', postURL(HB, POSTS.aw9.id), 'Selfless Soul Award', '27 December · Always right you are 🥹', 'Maheen 🧿'),
    postPage('posts/aw10.webp', postURL(HB, POSTS.aw10.id), 'The Compassionate Rebel Award', '27 December · Perfect answer as always ✅', 'Pranav 🫂'));
  spread(story('28 December', 'Archive sealed 💌', `<p>5 files. 5 codes. One name: Armaan 🫂</p>
    <p>Roast, melodies, ink, honours… sab khatam.</p>
    <p>Par teri kahani ka ek panna abhi bhi chhupa hai 🧿 31.12.2026 ⏳</p>`),
    postPage('posts/file6.webp', postURL(HB, POSTS.file6.id), 'Five files. Five codes. One name.', '28 December', 'Bhaiii... seeing my own replies in this just got me ❤️ For a second I really thought it was over.. then FILE 00? showed up 😭 Now I can\'t wait for the 31st. Love u guys. Tahir Bhaijaan what an edit 🔥'));
  spread(postPage('posts/exec.webp', postURL(HB, POSTS.exec.id), 'The Execution 🎬', '29 December · real chats, real lafde 😭', 'Man.. I\'m speechless. You all have been planning my birthday since November itself… Now I finally get why my GC Chosen Ones has been so inactive lately 💔 I\'m really lucky to have each and every one of you. Dil se shukriya everyone. Love you all so much 💙💚💛💜🩷'),
    story('29 December', 'Final reveal 31st ko ⏳', `<p>Plan 31 ka tha. Lafda roz ka 😂</p>
    <p>Ye tha behind the scenes, jo kisi ne nahi dekha.</p>
    <p>Bas ek panna baaki hai…</p>`));
  spread(postPage('posts/file000.webp', postURL(HB, POSTS.file000.id), 'File 000 · Memories Ka Ghar 🏠', '30 December · na game, na roast, sirf yaadein', 'You guys built me a whole House?? 😭 Every poster even my own replies on the walls... I have no words yaar :((((( "Welcome home..Armaan" got me frrr 🫂🧿 Now how do I wait till 12 for that last wall?? I will keep visiting it whenever I miss these beautiful memories. Alhamdulillah ❤️🧿'),
    story('30 December', 'Welcome home, Armaan 🏠', `<p>Ye ghar tera hai. Har poster, har dua, har reply… sab yahin sambhal ke rakha hai.</p>
    <p>Jab bhi yaad aaye, bas darwaza khatkhata dena 🚪</p>
    <p>Aakhri deewar 31 ki raat 12 baje khulegi 🧿</p>`));
  spread(postPage('posts/gussa.webp', postURL(HB, POSTS.gussa.id), 'Gussa paanch minute ka… dosti hamesha ki', '13 December'),
    postPage('posts/replies.webp', postURL(HB, POSTS.replies.id), 'Tere saare replies, humne sambhal ke rakhe', '12 December'));
  spread(story('tere replies', 'Saved ❤️', `<ul><li>“What is this mystery? 🤔”</li><li>“Bhai yeh kya kar diya aap sabne ❤️”</li>
    <li>“Grateful for this unexpected brotherhood.”</li><li>“Really blessed to have a loyal and supportive friend like you.”</li></ul>
    <p>Aur abhi khatam nahi hua…</p>`), chapter('Chapter Four', 'The Birthday', 'jis din ka sabko<br>wait hai', 'cake', null, 3));
  if (unlocked) { spread(countdownPage(), heartPage()); spread(wishPage(), blank()); }
  else spread(countdownPage(), sealedPage());
  P.push(backCover());
  return P;
}

/* =========================================================== the book */
const book = $('#book');
let pageEls = [], leaves = [], mode = '', flipped = 0, busy = false, pw = 0, ph = 0;
function makePages() {
  seed = 11;
  pageEls = buildPages().map((h, i) => {
    const t = document.createElement('div'); t.innerHTML = emoHTML(h); const el = t.firstElementChild;
    if (i > 0 && !el.classList.contains('backcover') && !el.classList.contains('blank')) el.querySelector('.pg').insertAdjacentHTML('beforeend', `<span class="pageno">${i}</span>`);
    return el;
  });
  markVoices();
}
function face(side, el) {
  const f = document.createElement('div'); f.className = 'face ' + side;
  if (el) f.appendChild(el); else { const t = document.createElement('div'); t.innerHTML = blank(); f.appendChild(t.firstElementChild); }
  const s = document.createElement('i'); s.className = 'shade'; f.appendChild(s);
  return f;
}
function buildLeaves(newMode, keepPage) {
  mode = newMode; book.className = mode;
  book.querySelectorAll('.leaf,.blk').forEach(n => n.remove());
  book.insertAdjacentHTML('afterbegin', '<i class="blk l"></i><i class="blk r"></i>');
  leaves = [];
  if (mode === 'double') {
    for (let i = 0; i < Math.ceil(pageEls.length / 2); i++) {
      const l = document.createElement('div'); l.className = 'leaf';
      l.append(face('front', pageEls[2 * i]), face('back', pageEls[2 * i + 1])); leaves.push(l);
    }
    flipped = keepPage === 0 ? 0 : Math.ceil(keepPage / 2);
  } else {
    pageEls.filter(p => !p.classList.contains('blank')).forEach(p => { const l = document.createElement('div'); l.className = 'leaf'; l.append(face('front', p), face('back', null)); leaves.push(l); });
    flipped = keepPage === 0 ? 0 : Math.min(keepPage, leaves.length - 1);
  }
  leaves.forEach(l => book.appendChild(l));
  leaves.forEach((l, i) => setAngle(i, i < flipped ? -180 : 0));
  links(); tick();
  stack();
}
function rebuild() { const keep = currentPage(); makePages(); buildLeaves(mode, keep); markLive(); }
function currentPage() { return mode === 'double' ? (flipped === 0 ? 0 : 2 * flipped - 1) : flipped; }
// the page elements the reader can see right now
function visiblePages() {
  if (mode === 'double') return [flipped > 0 ? leaves[flipped - 1].children[1] : null, flipped < leaves.length ? leaves[flipped].children[0] : null].filter(Boolean).map(f => f.querySelector('.page'));
  return flipped < leaves.length ? [leaves[flipped].children[0].querySelector('.page')] : [];
}
function setAngle(i, a) {
  const l = leaves[i]; if (!l) return; l._a = a;
  l.style.transform = `rotateY(${a.toFixed(2)}deg)`;
  const s = Math.sin(-a * Math.PI / 180);
  l.children[0].querySelector('.shade').style.opacity = (a > -90 ? s * .55 : 0).toFixed(3);
  l.children[1].querySelector('.shade').style.opacity = (a <= -90 ? s * .55 : 0).toFixed(3);
  if (mode === 'single') l.style.opacity = (1 - clamp((-a - 110) / 70)).toFixed(3);
  else l.style.opacity = '';
}
function stack(active) {
  const L = leaves.length;
  leaves.forEach((l, i) => {
    const near = i >= flipped - 2 && i <= flipped + 1;
    l.style.visibility = near || i === active ? 'visible' : 'hidden';
    l.style.zIndex = i === active ? 900 : (i < flipped ? 10 + i : 10 + L - i);
  });
  book.classList.toggle('at-start', flipped === 0); book.classList.toggle('at-end', flipped === leaves.length);
  book.style.setProperty('--shell', mode === 'double' && (flipped === 0 || flipped === leaves.length) ? 0 : 1);
  if (mode === 'double') {
    // a closed book sits on one side
    const shift = flipped === 0 ? -pw / 2 : flipped === leaves.length ? pw / 2 : 0;
    gsap.to(book, {x: shift, duration: .7, ease: 'power2.inOut', overwrite: 'auto'});
  } else gsap.set(book, {x: 0});
  hud();
}
function turn(dir, fast) {
  if (busy || roomOn) return false;
  const i = dir > 0 ? flipped : flipped - 1;
  if (i < 0 || i >= leaves.length) return false;
  busy = true; stack(i);
  const o = {a: leaves[i]._a || 0};
  const to = dir > 0 ? -180 : 0;
  flipSound();
  gsap.to(o, {a: to, duration: fast ? .35 : reduced ? .25 : .95, ease: 'power2.inOut', onUpdate: () => setAngle(i, o.a), onComplete: () => {
    flipped += dir > 0 ? 1 : -1; busy = false; stack(); onPage();
  }});
  return true;
}
function jumpTo(leafIndex) {
  leafIndex = clamp(leafIndex, 0, leaves.length);
  if (leafIndex === flipped || busy) return;
  const dir = leafIndex > flipped ? 1 : -1;
  // flip quickly to one page before, then a proper flip for the last one
  while (Math.abs(leafIndex - flipped) > 1) { setAngle(dir > 0 ? flipped : flipped - 1, dir > 0 ? -180 : 0); flipped += dir; }
  stack(); turn(dir);
}

/* layout */
function layout() {
  const vw = innerWidth, vh = innerHeight;
  const availH = vh - (vh < 560 ? 66 : 96);
  const want = vw / vh > 1.15 && vw >= 760 && vh >= 520 ? 'double' : 'single';
  const asp = want === 'double' ? .72 : .66;
  if (want === 'double') { ph = Math.min(availH, (vw - 56) / 2 / asp); }
  else { ph = Math.min(availH, (vw - 26) / asp); }
  pw = Math.floor(ph * asp); ph = Math.floor(ph);
  document.documentElement.style.setProperty('--pw', pw + 'px');
  document.documentElement.style.setProperty('--ph', ph + 'px');
  book.style.setProperty('--spread', want === 'double' ? 2 : 1);
  document.body.classList.toggle('land', vw / vh > 1.05);
  if (want !== mode) buildLeaves(want, currentPage()); else stack();
  placeRoom();
  if (roomOn) gsap.set('#stage', roomPose());
  embedVisible();
}

/* =============================================================== input */
let dragging = null;
book.addEventListener('pointerdown', e => {
  if (roomOn && !momentOn) { roomView(false); return; }
  if (e.target.closest('a,button,.embed') || busy) return;
  stopAuto();
  dragging = {x: e.clientX, y: e.clientY, i: null, dir: 0, moved: false};
  book.setPointerCapture(e.pointerId);
});
book.addEventListener('pointermove', e => {
  const d = dragging; if (!d) return;
  const dx = e.clientX - d.x;
  if (!d.moved) {
    if (Math.abs(dx) < 10) return;
    d.moved = true; d.dir = dx < 0 ? 1 : -1; d.i = d.dir > 0 ? flipped : flipped - 1;
    if (d.i < 0 || d.i >= leaves.length) { d.i = null; return; }
    stack(d.i); flipSound(true);
  }
  if (d.i == null) return;
  const span = pw * (mode === 'double' ? 1.6 : 1.1);
  const a = d.dir > 0 ? clamp(dx / span, -1, 0) * 180 : -180 + clamp(dx / span, 0, 1) * 180;
  setAngle(d.i, a);
});
function endDrag(e) {
  const d = dragging; dragging = null; if (!d) return;
  if (!d.moved) { // a tap turns the page
    const r = book.getBoundingClientRect();
    const right = mode === 'double' ? e.clientX > r.left + r.width / 2 : e.clientX > r.left + r.width * .4;
    turn(right ? 1 : -1); return;
  }
  if (d.i == null) return;
  const a = leaves[d.i]._a, done = d.dir > 0 ? a < -60 : a > -120;
  const o = {a}; busy = true;
  gsap.to(o, {a: done ? (d.dir > 0 ? -180 : 0) : (d.dir > 0 ? 0 : -180), duration: .45, ease: 'power2.out', onUpdate: () => setAngle(d.i, o.a), onComplete: () => {
    busy = false; if (done) flipped += d.dir; stack(); if (done) onPage();
  }});
}
book.addEventListener('pointerup', endDrag);
book.addEventListener('pointercancel', endDrag);
let wheelAcc = 0, wheelT = 0;
addEventListener('wheel', e => {
  if (!opened || e.target.closest('.embed')) return; e.preventDefault();
  if (roomOn) return;
  const now = performance.now(); if (now - wheelT > 300) wheelAcc = 0;
  wheelAcc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; wheelT = now;
  if (Math.abs(wheelAcc) > 70 && !busy) { stopAuto(); turn(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; }
}, {passive: false});
addEventListener('keydown', e => {
  if (!opened) return;
  if (e.key === 'Escape' && roomOn && !momentOn) { roomView(false); return; }
  if (['ArrowRight', 'PageDown', ' '].includes(e.key) && !(e.target.closest && e.target.closest('a,button'))) { e.preventDefault(); stopAuto(); turn(1); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); stopAuto(); turn(-1); }
});
$('#prevBtn').addEventListener('click', () => { stopAuto(); turn(-1); });
$('#nextBtn').addEventListener('click', () => { stopAuto(); turn(1); });
$('#wishJump').addEventListener('click', () => { if (momentOn) return; stopAuto(); const was = roomOn; if (was) roomView(false); setTimeout(() => jumpTo(leaves.length - (mode === 'double' ? 1 : 2)), was ? 1200 : 0); });
$('#roomBtn').addEventListener('click', () => { if (momentOn) return; stopAuto(); if (roomOn) roomView(false); gsap.to('#hud', {autoAlpha: 0, duration: .3}); walkIn(); });
// his room in 3D: every chapter read so far hangs on its walls
// his room is a small museum: every memory hangs on its walls; the birthday wall opens at midnight
function walkIn(fromDoor) {
  if (!window.MemGallery) return Promise.resolve();
  const shown = {1: true, 2: true, 3: true, 4: unlocked};
  const sig = JSON.stringify([shown, unlocked, WISHES.length]);
  stopAuto();
  const h = $('#mHint'); if (h) { h.style.opacity = 1; setTimeout(() => { h.style.opacity = 0; }, 9000); }
  return window.MemGallery.open(museumCtx(fromDoor));
}
function museumCtx(fromDoor) {
  const shown = {1: true, 2: true, 3: true, 4: unlocked};
  return {A, WISHES, POSTS, HB, postURL, ICON, added: shown, unlocked, BIRTHDAY, sig: JSON.stringify([shown, unlocked, WISHES.length]), isMuted: () => muted, deferShow: !!fromDoor, onExit: showDiary};
}
// leaving the museum by his diary: the diary opens
function showDiary() {
  gsap.set('#stage', {opacity: 1}); if (roomOn) roomView(false, true);
  gsap.to('#hud', {autoAlpha: 1, duration: .5});
  if (flipped === 0) setTimeout(() => { turn(1); setTimeout(showHint, 1000); }, 500);
}
document.addEventListener('click', e => {
  if (e.target.id === 'againBtn') { stopAuto(); jumpTo(0); setTimeout(startAuto, 1600); }
  const vn = e.target.closest && e.target.closest('.vn'); if (vn) { stopAuto(); playVoice(vn); }
});
$('#roomCap').addEventListener('click', () => { if (momentTL) momentTL.progress(1); });

/* ========================================================== auto-read */
const playBtn = $('#playBtn');
let autoT = null;
function dwell() {
  const words = visiblePages().map(p => p.textContent).join(' ').split(/\s+/).length;
  return clamp(3500 + words * 190, 4500, 12000);
}
function startAuto() { stopAuto(); playBtn.classList.add('on'); playBtn.setAttribute('aria-label', 'Pause'); schedule(); }
function schedule() { clearTimeout(autoT); autoT = setTimeout(() => { if (momentOn || roomOn) return schedule(); if (!turn(1)) stopAuto(); }, dwell()); }
function stopAuto() { clearTimeout(autoT); autoT = null; playBtn.classList.remove('on'); playBtn.setAttribute('aria-label', 'Read to me'); }
playBtn.addEventListener('click', () => autoT ? stopAuto() : (turn(1), startAuto()));
function markLive() {
  const vis = visiblePages();
  pageEls.forEach(p => p.classList.toggle('live', vis.includes(p)));
}
async function onPage() {
  hideHint(); markLive(); embedVisible();
  // finishing a chapter puts it up on his wall
  const upto = Math.max(-1, ...visiblePages().map(p => pageEls.indexOf(p)));
  const k = Math.max(0, ...pageEls.slice(0, upto + 1).map(p => +p.dataset.unlock || 0));
  if (k && !added[k]) {
    for (let j = 1; j < k; j++) if (!added[j]) addItem(j, false);
    const was = playBtn.classList.contains('on');
    await roomMoment(k);
    if (was) schedule();
  } else if (playBtn.classList.contains('on')) schedule();
}

/* ================================================================ HUD */
function hud() {
  const P = pageEls.length, c = currentPage();
  $('#pageNo').textContent = mode === 'double' && c > 0 && c < P - 1 ? `${c}–${c + 1} / ${P - 1}` : `${c} / ${P - 1}`;
  $('#progBar').style.transform = `scaleX(${(flipped / leaves.length).toFixed(3)})`;
  $('#wishJump').textContent = unlocked ? 'Wish' : '31 Dec';
}
const hint = $('#hint');
function showHint() { $('#hintTxt').textContent = isTouch ? 'Swipe to turn the page' : 'Click or scroll to turn the page'; gsap.to(hint, {autoAlpha: 1, duration: .6}); }
function hideHint() { if (hint.style.visibility !== 'hidden') gsap.to(hint, {autoAlpha: 0, duration: .4}); }

/* ============================================================== sound */
const song = $('#song'), soundBtn = $('#sound');
let hasSong = true, actx = null, muted = false;
// two songs about yaari, one after the other, round and round
const TRACKS = ['music/tera-yaar-hoon-main.mp3', 'music/yaaron.mp3'];
let track = 0;
song.src = A(TRACKS[0]);
song.addEventListener('ended', () => { track = (track + 1) % TRACKS.length; song.src = A(TRACKS[track]); if (!muted) song.play().catch(() => {}); });
song.addEventListener('error', () => { hasSong = false; });
function noise(len, f0, f1, gain, q = .7) {
  if (muted || !actx) return;
  const t = actx.currentTime;
  const buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) { const x = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * Math.min(1, x * 1.6)), 2) * (1 - x * .6); }
  const src = actx.createBufferSource(); src.buffer = buf;
  const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
  bp.frequency.setValueAtTime(f0, t); bp.frequency.linearRampToValueAtTime(f1, t + len);
  const g = actx.createGain(); g.gain.value = gain;
  src.connect(bp).connect(g).connect(actx.destination); src.start(t);
}
const flipSound = soft => noise(soft ? .25 : .42, 900, 3200, soft ? .12 : .22);
const pinSound = () => noise(.09, 2400, 1800, .18, 2);
function knock() {
  if (muted || !actx) return;
  const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain(), lp = actx.createBiquadFilter();
  o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(60, t + .12);
  lp.type = 'lowpass'; lp.frequency.value = 600;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.9, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
  o.connect(lp).connect(g).connect(actx.destination); o.start(t); o.stop(t + .2);
  noise(.06, 800, 500, .35, 1.2);
}
soundBtn.addEventListener('click', () => {
  muted = !muted; soundBtn.classList.toggle('muted', muted); song.muted = muted; vAudio.muted = muted;
  soundBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  if (!muted && hasSong && song.paused) song.play().catch(() => {});
});
document.addEventListener('visibilitychange', () => { if (!hasSong) return; if (document.hidden) song.pause(); else if (!muted && opened) song.play().catch(() => {}); });

/* ========================================================= voice notes */
// assets/voice/<handle>.mp3, or a link in the countdown sheet
const VOICE = {};
// handles that have a file in assets/voice/<handle>.mp3 (no guessing, so no failed requests)
const VOICE_NOTES = [];
const vAudio = new Audio(); vAudio.preload = 'none';
let vBtn = null;
function driveLink(u) { const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]+)/); return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : u; }
function markVoices() { pageEls.forEach(p => $$('.vn', p).forEach(b => b.classList.toggle('has', !!VOICE[b.dataset.h]))); }
function findVoices() {
  WISHES.forEach(w => {
    if (w.v) { VOICE[w.h] = driveLink(w.v); return; }
    const key = `voice/${w.h}.mp3`;
    if (window.__ASSETS && __ASSETS[key]) { VOICE[w.h] = __ASSETS[key]; return; }
    if (!ONLINE || !VOICE_NOTES.includes(w.h)) return;
    fetch('assets/' + key, {method: 'HEAD'}).then(r => { if (r.ok && /audio|mpeg|octet/.test(r.headers.get('content-type') || 'audio')) { VOICE[w.h] = 'assets/' + key; markVoices(); } }).catch(() => {});
  });
  markVoices();
}
function playVoice(btn) {
  const h = btn.dataset.h, src = VOICE[h]; if (!src) return;
  if (vBtn === btn && !vAudio.paused) { vAudio.pause(); return; }
  if (vBtn) vBtn.classList.remove('playing');
  vBtn = btn; vAudio.src = src; vAudio.currentTime = 0;
  vAudio.play().then(() => { btn.classList.add('playing'); if (hasSong) gsap.to(song, {volume: .12, duration: .6}); }).catch(() => {});
}
const vDone = () => { if (vBtn) vBtn.classList.remove('playing'); if (hasSong && !song.paused) gsap.to(song, {volume: .7, duration: 1.2}); };
vAudio.addEventListener('ended', vDone); vAudio.addEventListener('pause', vDone);

/* ====================================================== real X embeds */
// Where the page is allowed to load X (your own hosting), the real posts replace the photos and play right here.
let TW = null;
function loadX() {
  if (!ONLINE && location.protocol !== 'file:') return;
  const s = document.createElement('script'); s.src = 'https://platform.twitter.com/widgets.js'; s.async = true; s.charset = 'utf-8';
  s.onload = () => { if (window.twttr && twttr.ready) twttr.ready(t => { TW = t; embedVisible(); }); };
  document.head.appendChild(s);
}
function embedVisible() {
  if (!TW || !TW.widgets) return;
  const cand = new Set();
  [flipped - 2, flipped - 1, flipped, flipped + 1].forEach(i => { const l = leaves[i]; if (l) $$('.page[data-tid]', l).forEach(p => cand.add(p)); });
  cand.forEach(p => {
    if (p.dataset.emb || !p.dataset.tid) return; p.dataset.emb = 1;
    const box = document.createElement('div'); box.className = 'embed'; p.querySelector('.print').appendChild(box);
    TW.widgets.createTweet(p.dataset.tid, box, {conversation: 'none', dnt: true, align: 'center', width: Math.max(250, Math.min(550, Math.round(pw * .86)))})
      .then(el => { if (el) p.classList.add('embedded'); else box.remove(); }).catch(() => box.remove());
  });
}

/* ====================================================== countdown sheet */
function parseCSV(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
async function loadSheet() {
  if (!ONLINE || !SHEET_ID) return false;
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 5000);
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`, {signal: ctl.signal});
    if (!r.ok) return false;
    const rows = parseCSV(await r.text()); if (rows.length < 2) return false;
    const hd = rows[0].map(x => x.trim().toLowerCase()), col = k => hd.indexOf(k);
    let changed = false;
    rows.slice(1).forEach(c => {
      const get = k => (col(k) >= 0 ? (c[col(k)] || '').trim() : '');
      const d = parseInt(get('days_left'), 10), h = get('x_handle').replace(/^@/, ''), link = get('post_link');
      const id = (link.match(/status\/(\d+)/) || [])[1];
      if (!(d >= 1 && d <= 30) || !h || !id) return;
      const w = WISHES.find(x => x.d === d);
      if (w && w.h.toLowerCase() !== h.toLowerCase()) return; // that day is already filled from X
      const next = {n: get('name') || h, h, id, d, w: get('dua'), r: get('armaan_reply'), v: get('voice_note_link')};
      if (w) {
        ['w', 'r', 'v'].forEach(k => { if (next[k] && next[k] !== w[k]) { w[k] = next[k]; changed = true; } });
      } else { next.img = false; WISHES.push(next); changed = true; }
    });
    WISHES.sort((a, b) => b.d - a.d);
    return changed;
  } catch (e) { return false; }
}

/* ======================================================== live numbers */
function tick() {
  const ms = BIRTHDAY - Date.now();
  const T = $('#sdT');
  if (T) { const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4); T.textContent = ms > 0 ? `opens in ${d} days · ${h} hrs · ${m} min` : 'opening…'; }
  if (!unlocked && ms <= 0) unlock();
  const D = $('#cdD'); if (!D) return;
  if (ms <= 0) { D.textContent = '0'; $('#cdH').textContent = '0'; $('#cdM').textContent = '0'; $('#cdNote').textContent = Date.now() - BIRTHDAY < 864e5 ? 'Today is the day' : 'and the memories keep growing'; return; }
  D.textContent = Math.floor(ms / 864e5); $('#cdH').textContent = Math.floor(ms % 864e5 / 36e5); $('#cdM').textContent = Math.floor(ms % 36e5 / 6e4);
}
function links() {
  const cal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent("Armaan's Birthday 🎂 · midnight wishes")
    + '&dates=20261230T183000Z/20261230T190000Z&ctz=Asia/Kolkata&details=' + encodeURIComponent('Wish @Armaan_Xverse at midnight IST. #HBDArmaan · x.com/HBDARMAAN');
  $$('#calBtn,#calBtn2').forEach(c => c.href = cal);
  const w = $('#wishBtn'); if (w) w.href = 'https://x.com/intent/post?text=' + encodeURIComponent('Happy Birthday @Armaan_Xverse 🎂✨ Stay blessed, keep growing, make your parents proud. #HBDArmaan');
}
// midnight, 31 December: the sealed pages open
async function unlock() {
  unlocked = true;
  const at = flipped;
  rebuild();
  if (!opened) { doorIdle(); return; }
  while (busy || momentOn) await wait(200);
  if (roomOn) roomView(false);
  const target = mode === 'double' ? leaves.length - 2 : leaves.length - 3;
  await roomMoment(4, true);
  if (at !== target) { jumpTo(target); }
  burst();
}

/* ======================================================== Armaan's room */
// Every chapter he finishes goes up on his wall. By midnight, the room is full.
const added = {}, roomEl = $('#room');
// where things go on the photo of his room, in the photo's own pixels
const ROOM = {
  land: {W: 2048, H: 1152, z4: [170, 160, 1710, 92], z1: [120, 255, 760, 305], z2: [918, 250, 212, 345], z3: [1170, 255, 760, 350],
    cake: [1590, 800, 140, 160], balL: [560, 610, 160, 330], balR: [1760, 600, 160, 330], bookBottom: 958, bookH: 330, bookX: 1024},
  port: {W: 1152, H: 2048, z4: [120, 330, 912, 92], z2: [400, 438, 352, 300], z1: [118, 760, 462, 400], z3: [596, 760, 446, 390],
    cake: [850, 1460, 150, 170], balL: [120, 1180, 170, 300], balR: [880, 1170, 170, 300], bookBottom: 1630, bookH: 470, bookX: 576}
};
let roomG = null, roomFit = {s: 1, x: 0, y: 0};
function fitArt(el, W, H) {
  const s = Math.max(innerWidth / W, innerHeight / H), x = (innerWidth - W * s) / 2, y = (innerHeight - H * s) / 2;
  el.style.width = W + 'px'; el.style.height = H + 'px'; el.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  return {s, x, y};
}
function placeRoom() {
  const port = innerWidth / innerHeight < .9, g = port ? ROOM.port : ROOM.land, art = $('#roomArt');
  art.classList.toggle('port', port);
  roomG = g; roomFit = fitArt(art, g.W, g.H);
  const put = (el, r) => { if (el) Object.assign(el.style, {left: r[0] + 'px', top: r[1] + 'px', width: r[2] + 'px', height: r[3] + 'px'}); };
  ['z1', 'z2', 'z3', 'z4'].forEach(z => put($('.' + z, art), g[z]));
  put($('#deskItems .cake'), g.cake); put($('#deskItems .bal.l'), g.balL); put($('#deskItems .bal.r'), g.balR);
  fitWalls();
  const da = $('#doorArt'); if (da) { const f = fitArt(da, 2048, 1152); $('#doorCam').style.transformOrigin = `${f.x + 1034 * f.s}px ${f.y + 576 * f.s}px`; }
}
let roomOn = false, momentOn = false, momentTL = null;
const roomCount = () => $$('#room .mem.in').length;
function buildRoom() {
  // chapter one: the countdown posters, taped to the wall
  const z1 = $('#wall1');
  z1.innerHTML = `<p class="lbl mem">the countdown wall</p><div class="grid">${WISHES.map((w, i) => w.img === false
    ? `<figure class="wp mem pol" style="--r:${(rnd() * 8 - 4).toFixed(1)}deg">${tape(['', 'p', 'g'][i % 3], '')}${pfpImg(w.h)}<figcaption>${esc(w.n)} · ${w.d}</figcaption></figure>`
    : `<figure class="wp mem" style="--r:${(rnd() * 8 - 4).toFixed(1)}deg">${tape(['', 'p', 'g'][i % 3], '')}<img alt="" decoding="async" src="${A(`posters/${w.h}.webp`)}"><figcaption>${esc(w.n)} · ${w.d}</figcaption></figure>`).join('')}</div>`;
  // chapter two: a real clock (his time, India) and the sign
  $('#wall2').innerHTML = `<div class="clock mem"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" class="rim"/><circle cx="100" cy="100" r="86" class="dial"/>
    ${Array.from({length: 60}, (_, i) => `<line x1="100" y1="${i % 5 ? 20 : 18}" x2="100" y2="${i % 5 ? 24 : 30}" transform="rotate(${i * 6} 100 100)" class="${i % 5 ? 'm' : 'h'}"/>`).join('')}
    <line id="hH" x1="100" y1="104" x2="100" y2="58" class="hh"/><line id="hM" x1="100" y1="108" x2="100" y2="34" class="hm"/><line id="hS" x1="100" y1="118" x2="100" y2="28" class="hs"/><circle cx="100" cy="100" r="4.5" class="pin"/></svg></div>
    <p class="neon mem">beyond time</p>`;
  // chapter three: the roast board
  $('#wall3').innerHTML = `<div class="cork mem"><p class="lbl">who roasted?</p><div class="grid">${['r1','r2','r3','r4','r5','r6','r7','r8'].map(k => `<figure class="rp mem" style="--r:${(rnd() * 10 - 5).toFixed(1)}deg"><i class="pin"></i><img alt="" decoding="async" src="${A(`roast/${k}.webp`)}"></figure>`).join('')}</div></div>`;
  // chapter four: the birthday itself
  const txt = 'HAPPY BIRTHDAY ARMAAN', cols = ['#8e1c32', '#d8b46a', '#f3e6cc', '#b52a45', '#2f4a6b'];
  $('#wall4').innerHTML = `<div class="bunting mem">${[...txt].map((c, i) => c === ' ' ? '<i class="gap"></i>' : `<i style="--c:${cols[i % cols.length]};--r:${(rnd() * 8 - 4).toFixed(1)}deg"><b>${c}</b></i>`).join('')}</div>`;
  $('#deskItems').innerHTML = `<div class="cake mem"><i class="tier a"></i><i class="tier b"></i><span class="candles">${'<i><b></b></i>'.repeat(3)}</span></div>
    <div class="bal mem l">${['#8e1c32', '#d8b46a', '#b52a45'].map((c, i) => `<i style="--c:${c};--i:${i}"></i>`).join('')}</div>
    <div class="bal mem r">${['#d8b46a', '#6b1424', '#e9c77d'].map((c, i) => `<i style="--c:${c};--i:${i}"></i>`).join('')}</div>`;
  clock(); placeRoom();
}
setInterval(clock, 1000);
// size the posters so the whole set fits its patch of wall
function fitGrid(zone, grid, n, asp) {
  if (!zone || !grid) return;
  let gy = 0; for (let e = grid; e && e !== zone; e = e.offsetParent) gy += e.offsetTop;
  const zw = zone.clientWidth, zh = zone.clientHeight, W = zw * .98, H = (zh - gy - (zone.classList.contains('cork') ? zh * .06 : 0)) * .95, gap = Math.max(8, Math.min(22, zw * .03));
  let best = {w: 0, c: 1};
  for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = Math.min((W - gap * (c - 1)) / c, ((H - gap * (r - 1)) / r) / asp); if (w > best.w) best = {w, c}; }
  grid.style.setProperty('--cols', best.c); grid.style.setProperty('--w', Math.floor(best.w) + 'px'); grid.style.setProperty('--gap', Math.round(gap) + 'px');
}
function fitWalls() {
  fitGrid($('#wall1'), $('#wall1 .grid'), WISHES.length, 1.5);
  fitGrid($('#wall3 .cork'), $('#wall3 .grid'), 8, 1.4);
}
function clock() {
  const n = new Date(Date.now() + 330 * 6e4), h = n.getUTCHours() % 12, m = n.getUTCMinutes(), s = n.getUTCSeconds();
  const set = (id, deg) => { const el = document.getElementById(id); if (el) el.setAttribute('transform', `rotate(${deg} 100 100)`); };
  set('hH', h * 30 + m / 2); set('hM', m * 6 + s / 10); set('hS', s * 6);
}
function addItem(k, animate) {
  added[k] = true;
  const els = k === 4 ? $$('#wall4 .mem, #deskItems .mem') : $$(`#wall${k} .mem`);
  if (!animate || reduced) { els.forEach(e => e.classList.add('in')); gsap.set([...els, ...$$('#wall4 .bunting i')], {clearProps: 'opacity,transform'}); return null; }
  const tl = gsap.timeline();
  if (k === 1) {
    tl.add(() => $('#wall1 .lbl').classList.add('in'));
    $$('#wall1 .wp').forEach((e, i) => tl.fromTo(e, {opacity: 0, scale: 1.5, y: -30}, {opacity: 1, scale: 1, y: 0, duration: .42, ease: 'power3.out', onStart: () => { e.classList.add('in'); pinSound(); }}, .25 + i * .16));
  } else if (k === 2) {
    const [c, n] = [$('#wall2 .clock'), $('#wall2 .neon')];
    tl.fromTo(c, {opacity: 0, y: -40, rotate: -8}, {opacity: 1, y: 0, rotate: 0, duration: .9, ease: 'bounce.out', onStart: () => c.classList.add('in')}, .2)
      .add(() => { n.classList.add('in', 'flick'); }, 1.2);
  } else if (k === 3) {
    const cork = $('#wall3 .cork');
    tl.fromTo(cork, {opacity: 0, scale: .9}, {opacity: 1, scale: 1, duration: .6, ease: 'power2.out', onStart: () => cork.classList.add('in')}, .2);
    $$('#wall3 .rp').forEach((e, i) => tl.fromTo(e, {opacity: 0, y: -24, rotate: 0}, {opacity: 1, y: 0, rotate: e.style.getPropertyValue('--r'), duration: .35, ease: 'back.out(2)', clearProps: 'transform', onStart: () => { e.classList.add('in'); pinSound(); }}, .7 + i * .2));
  } else {
    const b = $('#wall4 .bunting'), flags = $$('#wall4 .bunting i:not(.gap)');
    tl.add(() => b.classList.add('in'), 0);
    flags.forEach((f, i) => tl.fromTo(f, {opacity: 0, y: -20}, {opacity: 1, y: 0, duration: .3, ease: 'back.out(2)'}, .2 + i * .06));
    $$('#deskItems .bal').forEach((e, i) => tl.fromTo(e, {opacity: 0, y: 120}, {opacity: 1, y: 0, duration: 1.4, ease: 'power2.out', onStart: () => e.classList.add('in')}, .4 + i * .2));
    const cake = $('#deskItems .cake');
    tl.fromTo(cake, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: .7, ease: 'power2.out', onStart: () => cake.classList.add('in')}, 1);
  }
  return tl;
}
// where the book rests on his desk in the photo, when we step back to look at the room
function roomPose() {
  const vw = innerWidth, vh = innerHeight, g = roomG || ROOM.land, f = roomFit;
  const bw = pw * (mode === 'double' ? 2 : 1);
  let s = (g.bookH * f.s) / ph;
  s = Math.min(s, (vw * .5) / bw);
  const top = 10, bot = vh < 560 ? 56 : 64, cy = top + (vh - top - bot) / 2;
  const wantCy = f.y + g.bookBottom * f.s - ph * s / 2, wantCx = f.x + g.bookX * f.s;
  return {scale: s, y: wantCy - (vh / 2 + (cy - vh / 2) * s), x: wantCx - vw / 2, transformOrigin: '50% 50%'};
}
function roomView(on, instant) {
  roomOn = on; document.body.classList.toggle('room-on', on);
  $('#roomBtn').classList.toggle('on', on);
  const d = instant ? 0 : 1.15;
  gsap.to('#stage', on ? {...roomPose(), duration: d, ease: 'power3.inOut'} : {scale: 1, x: 0, y: 0, duration: d, ease: 'power3.inOut'});
  gsap.to(roomEl, {'--blur': on ? 0 : 7, '--dim': on ? 1 : .5, duration: d, ease: 'power2.inOut'});
  if (!on) caption('');
}
let capT;
function caption(t, hold = 0) {
  const c = $('#roomCap'); clearTimeout(capT);
  if (!t) { gsap.to(c, {autoAlpha: 0, y: -8, duration: .35}); return; }
  c.innerHTML = t; gsap.fromTo(c, {autoAlpha: 0, y: -8}, {autoAlpha: 1, y: 0, duration: .5});
  if (hold) capT = setTimeout(() => caption(''), hold);
}
const CAPS = {
  get 1() { return `Chapter One deewar pe lag gaya.<small>${WISHES.length} posters · ${WISHES.length} duas</small>`; },
  2: 'Beyond Time ka corner.<small>ghadi India ka time dikhati hai</small>',
  3: 'The Files, board pe.<small>8 roasts · 1 bechara Armaan 😂</small>',
  4: 'Room ready hai 12 baje ke liye.<small>Happy Birthday Armaan 🎂</small>'
};
async function roomMoment(k, celebrate) {
  if (added[k]) return;
  momentOn = true; busy = true;
  roomView(true); caption(CAPS[k]);
  await wait(1250);
  momentTL = addItem(k, true);
  if (k === 4 || celebrate) burst();
  await new Promise(r => { if (!momentTL) return r(); momentTL.eventCallback('onComplete', r); });
  momentTL = null;
  await wait(k === 1 ? 1300 : 1700);
  caption(''); roomView(false);
  await wait(1200);
  momentOn = false; busy = false;
}
function burst() {
  if (reduced) return;
  const box = $('#burst'), cols = ['#ffd27a', '#d8b46a', '#c2354f', '#fff1d6', '#e46a8a', '#b98a3c'];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i'), a = rnd() * Math.PI * 2, r = 30 + rnd() * 45;
    p.style.cssText = `--c:${cols[i % cols.length]};--s:${(5 + rnd() * 7).toFixed(0)}px`;
    box.appendChild(p);
    gsap.fromTo(p, {x: innerWidth / 2, y: innerHeight * .55, rotate: 0}, {x: innerWidth / 2 + Math.cos(a) * r * innerWidth / 100, y: innerHeight * .55 + Math.sin(a) * r * innerHeight / 100 - 80, rotate: rnd() * 720, duration: 1.1 + rnd() * .6, ease: 'power3.out'});
    gsap.to(p, {y: '+=' + innerHeight * .7, opacity: 0, duration: 2.4, delay: 1.1, ease: 'power1.in', onComplete: () => p.remove()});
  }
}

/* ============================================================ opening */
// No title card: the first thing you see is his door. Tap it to knock.
let opened = false;
function doorIdle() {
  const days = Math.max(0, Math.ceil((BIRTHDAY - Date.now()) / 864e5));
  $('#tagDays').textContent = Date.now() >= BIRTHDAY && Date.now() - BIRTHDAY < 864e5 ? "it's today" : days === 1 ? '1 day to go' : days ? `${days} days to go` : '31 · 12 · 2026';
  placeRoom();
  gsap.fromTo('#doorCam', {scale: 1.1}, {scale: 1.02, duration: 7, ease: 'power2.out'});
  gsap.fromTo('#doorArt .spill', {opacity: .25}, {opacity: .5, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1});
  gsap.fromTo('#doorHint', {opacity: 0}, {opacity: 1, duration: 1, delay: 1.2});
  // load the first pages while he stands at the door
  $$('#book img, #room img').slice(0, 30).forEach(i => i.decode && i.decode().catch(() => {}));
  // and get the museum ready behind the door, so opening it doesn't stutter
  const ready = () => { if (!opened && window.MemGallery && MemGallery.prep) MemGallery.prep(museumCtx(true)); };
  whenGallery(60000).then(ok => ok && setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(ready, {timeout: 1500}) : ready()), 700));
}
// the 3D museum script is big; on a slow connection it may still be on its way
function whenGallery(ms) {
  if (window.MemGallery) return Promise.resolve(true);
  return new Promise(res => {
    const done = ok => { clearTimeout(t); removeEventListener('memgallery', yes); res(ok); }, yes = () => done(true);
    addEventListener('memgallery', yes);
    const t = setTimeout(() => done(!!window.MemGallery), ms);
  });
}
async function openDiary() {
  if (opened) return; opened = true;
  try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
  if (hasSong) { song.volume = 0; song.play().then(() => gsap.to(song, {volume: .7, duration: 3})).catch(() => {}); }
  soundBtn.hidden = false;
  gsap.killTweensOf('#doorArt .spill'); gsap.killTweensOf('#doorCam');
  const door = $('#door'), q = reduced ? .2 : 1;
  placeRoom();
  const tl = gsap.timeline();
  tl.to('#doorHint', {opacity: 0, duration: .3}, 0)
    .add(() => { knock(); gsap.fromTo('#doorArt .leaf', {x: 0}, {x: 1.5, duration: .05, yoyo: true, repeat: 3}); }, .1)
    .add(() => { knock(); gsap.fromTo('#doorArt .leaf', {x: 0}, {x: 1.5, duration: .05, yoyo: true, repeat: 3}); }, .42)
    // if the museum behind the door isn't ready yet, wait at the door a moment (like someone's coming to open it)
    .add(() => { if (!museumGo.done) { tl.pause(); museumGo.then(() => tl.resume()); } }, 1.22)
    .add(() => { if (window.MemGallery && MemGallery.hold) MemGallery.hold(3400 * q); }, 1.25)
    .add(() => noise(.9, 300, 160, .05, 3), 1.3)
    .to('#doorArt .spill', {opacity: 1, duration: 1.6}, 1.3)
    .to('#doorArt .tag', {opacity: 0, duration: .25}, 1.3)
    .to('#doorArt .leaf', {rotateY: 72, transformPerspective: 2200, duration: 1.9 * q, ease: 'power2.inOut'}, 1.3)
    .to('#doorArt .leaf .shine', {opacity: .45, duration: 1.9 * q, ease: 'power2.inOut'}, 1.3)
    .to('#doorCam', {scale: 3.4, duration: 1.8 * q, ease: 'power2.in'}, 2.5)
    .add(() => { if (!museumGo.ok) return; const m = $('#museum'); m.style.opacity = 0; m.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => { m.style.opacity = 1; })); }, 3.5)
    .set(door, {display: 'none'}, 4.5); // the museum fades in on top of the door; no need to fade both
  // the museum gets ready (if it isn't already) while he knocks; no museum script after 15s → the diary
  const museumGo = whenGallery(15000).then(ok => {
    museumGo.ok = ok;
    if (!ok) { tl.add(showDiary, 3.6); return; }
    walkIn(true);
    return MemGallery.whenReady();
  }).catch(() => {}).then(() => { museumGo.done = true; });
}
$('#openBtn').addEventListener('click', openDiary);
addEventListener('keydown', e => { if (!opened && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDiary(); } });

/* =============================================================== boot */
// keep animations on real time even when a frame is slow (the 3D room is heavy on small phones)
gsap.ticker.lagSmoothing(0);
makePages();
layout();
buildRoom();
setInterval(tick, 30000);
doorIdle();
findVoices();
loadX();
loadSheet().then(ch => { if (ch) { rebuild(); buildRoom(); Object.keys(added).forEach(k => addItem(+k, false)); findVoices(); } });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 120); });
if (PREVIEW) { window.__jump = i => jumpTo(i); window.__mctx = museumCtx; }
})();
