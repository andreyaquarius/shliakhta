import { createPageCurl } from './page-curl.js?v=leather-spread';
import { createBookMagnifier } from './magnifier.js?v=drag-handle';
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const format = n => n.toLocaleString('uk-UA');
const archives = {
 dako:{short:'ДАКО',name:'Державний архів Київської області',region:'Київська губернія',fund:'Київське дворянське депутатське зібрання',fundNames:{'13':'Київська лікарська управа','36':'Київський губернський землемір при губернському правлінні','280':'Київська казенна палата'},fond:'782',fondLabel:'ФОНДИ 13, 36, 280 І 782',url:'https://archium.dako.gov.ua/fonds/227/',note:'У фонді 782 опрацьовано описи 1–5. У фонді 280 є справи про визнання дворянства та облік шляхти, у фондах 13 і 36 — запит про метрику та припис про іменний список.'},
 dazho:{short:'ДАЖО',name:'Державний архів Житомирської області',region:'Волинська губернія',fund:'Волинське дворянське депутатське зібрання',fond:'146',url:'https://zhytomyr.archives.gov.ua/?page_id=847',status:'6 706 записів у книзі',note:'Вебперелік опису 1 містить 6 702 шифри. Заголовки доповнено назвами з опису та іменного покажчика.'},
 dacho:{short:'ДАЧО',name:'Державний архів Чернігівської області',region:'Чернігівська губернія',fund:'Чернігівське губернське дворянське депутатське зібрання',fond:'133',url:'https://y2lmcmetyxjjaa.cg.gov.ua/!_%D0%9E%D0%9F%D0%98%D0%A1%D0%98/1_%D0%94%D0%B0%D0%B2%D0%BD%D1%96%D1%85%20%D0%B0%D0%BA%D1%82%D1%96%D0%B2/%D0%A4.133/',status:'738 карток у книзі',note:'Описи 1, 2, 4, 5 і 6 містять 737 змістових справ. Службова одиниця № 396 опису 1 має окрему картку. Для 702 справ є посилання на папки зі сканами. Опис 3 не зазначено в офіційному змісті фонду та анотованому реєстрі.'},
 dahmo:{short:'ДАХмО',name:'Державний архів Хмельницької області',region:'Подільська губернія',fund:'Подільське дворянське депутатське зібрання',fond:'230',url:'https://archium.dahmo.gov.ua/fonds/13780/',status:'7 999 карток у книзі',note:'Описи 1–5 містять відповідно 7 438, 320, 144, 4 і 93 шифри. Паспорт фонду зазначає 8 010 одиниць.'},
 dapo:{short:'ДАПО',name:'Державний архів Полтавської області',region:'Полтавська губернія',fund:'Полтавське губернське дворянське депутатське зібрання',fond:'379',url:'https://e-resource.poltava.archives.gov.ua/fonds/3660/',note:'Справи й родовідні списки за описами 1–3. Архівні описи, яким надано власні номери, також мають картки.'},
 daho:{short:'ДАХО (Харків)',name:'Державний архів Харківської області',region:'Харківська губернія',fund:'Харківське губернське дворянське депутатське зібрання',fundNames:{'15':'Канцелярія Харківського губернського предводителя дворянства','758':'Канцелярія предводителя дворянства Ізюмського повіту'},fond:'14',fondLabel:'ФОНДИ 14, 15 І 758',url:'https://archives.kh.gov.ua/?page_id=16179',note:'Родовідні книги, справи губернського предводителя дворянства та матеріали про посімейні списки дворян Ізюмського повіту.'},
 dadono:{short:'ДАДоО',name:'Державний архів Донецької області',region:'Донеччина',fund:'Слов’янська повітова дворянська опіка',fundNames:{'252':'Проводир дворянства Бахмутського повіту','253':'Бахмутська дворянська опіка'},fond:'254',fondLabel:'ФОНДИ 252–254',url:'https://web.archive.org/web/20220707171831id_/https://old-dn.archives.gov.ua/fondy/spis_fondf_ukr.htm',note:'Повістки про складання дворянських списків, журнали дворянських опік, справи про дворянську гідність, спадщину та опіку над маєтками.'},
 dalo:{short:'ДАЛО',name:'Державний архів Львівської області',region:'Львівщина',fund:'Справи про шляхетське походження',fundNames:{'2':'Магістрат королівського столичного міста Львова','21':'Державний архів у Львові Міністерства віросповідань та освіти','26':'Університет ім. Яна Казимира у Львові','350':'Дирекція поліції у Львові'},fond:'21',fondLabel:'ФОНДИ 2, 21, 26 І 350',url:'https://e.archivelviv.gov.ua/',note:'Архівні запити щодо походження, справа про графський титул та листування про дворянське походження.'},
 dazko:{short:'ДАЗкО',name:'Державний архів Закарпатської області',region:'Закарпаття',fund:'Наджупан Ужанської жупи, м. Ужгород',fond:'4',url:'https://dazo.gov.ua/ua/opysy-sprav',note:'Документи Ужанської жупи про прийняття до дворянського стану та складання списків дворян.'},
 dachvo:{short:'ДАЧвО',name:'Державний архів Чернівецької області',region:'Буковина',fund:'Буковинська окружна управа',fundNames:{'2':'Виконавчий комітет Буковинського сейму','1023':'Колекція документів, зібраних Чернівецьким окружним архівом'},fond:'1',fondLabel:'ФОНДИ 1, 2 І 1023',url:'https://cv.archives.gov.ua/opusu/opusu2.html',note:'Прохання, свідоцтва, реєстри й грамоти про дворянське та боярське походження на Буковині.'},
 dakherson:{short:'ДАХО (Херсон)',name:'Державний архів Херсонської області',region:'Херсонська губернія',fund:'Херсонське губернське дворянське депутатське зібрання',fond:'254',url:'https://kherson.archives.gov.ua/wp-content/uploads/2019/10/ReestrKhers.pdf',note:'Опис 1 містить документи про дворянські роди, грамоти та справи зібрання.'},
 cdiak:{short:'ЦДІАК',name:'Центральний державний історичний архів України, м. Київ',region:'Київ',fund:'Колекція документів Київської археографічної комісії',fundNames:{'51':'Генеральна військова канцелярія','127':'Київська духовна консисторія','128':'Києво-Печерська Свято-Успенська лавра, м. Київ','696':'Управління Київського поштово-телеграфного округу, м. Київ','1219':'Скоропадські','2232':'Андреєв Микола Артемович, краєзнавець','481':'Київська центральна комісія для ревізії дій дворянських депутатських зібрань','1045':'Рівненський та Новоград-Волинський деканати','1709':'Харківське намісницьке правління','1918':'Валківська дворянська опіка','1920':'Ізюмська дворянська опіка','1923':'Чугуївська дворянська опіка'},fond:'220',fondLabel:'ДВОРЯНСЬКІ СПРАВИ ТА ПОКАЖЧИКИ',url:'https://cdiak.archives.gov.ua/e-directory.php',note:'Докази шляхетства, грамоти, родовідні книги, запити про метрики, рішення ревізійної комісії, справи дворянських опік та списки дворян Харківського намісництва.'},
 cdial:{short:'ЦДІАЛ',name:'Центральний державний історичний архів України, м. Львів',region:'Галичина',fund:'Галицьке намісництво',fundNames:{'9':'Львівський гродський суд','10':'Львівський земський суд','131':'Колекція грамот на пергаменті','134':'Колекція документів про шляхетські маєтки','165':'Крайовий комітет, м. Львів','166':'Крайова табуля, м. Львів','181':'Лянцкоронські, графи','358':'Андрей Шептицький','575':'Становий комітет, м. Львів','793':'Командування Люблянського військового округу','836':'Третери'},fond:'146',fondLabel:'ФОНДИ 9, 10, 131, 134, 146, 165, 166, 181, 358, 575, 793, 836',url:'https://archium.tsdial.archives.gov.ua/',note:'Справи про підтвердження шляхетства, грамоти, родовідні матеріали та покажчики шляхетських прав.'},
 anrm:{short:'НАРМ',name:'Національний архів Республіки Молдова',region:'Бессарабія',fund:'Бессарабське дворянське депутатське зібрання',fond:'88',url:'https://arhiva.gov.md/inventarele-fondul-nr-88-adunarea-deputatilor-nobilimii-din-gubernia-basarabia-1811-1917/',note:'Повний опис 2 фонду 88 і окремі справи з опису 1. Родовідні книги, іменні справи та документи дворянського зібрання.'},
 daark:{short:'ДААРК',name:'Державний архів в Автономній Республіці Крим',region:'Таврійська губернія',fund:'Таврійське дворянське депутатське зібрання',fond:'49',url:'https://db.archives.gov.ua/metric-books/?arch_id=11',status:'Частина справ у каталозі',note:"У каталозі 79 справ з опису 1 фонду 49."},
 rgia:{short:'РГІА',name:'Російський державний історичний архів',fund:'Департамент Герольдії Правительствуючого Сенату',fond:'1343',url:'https://fgurgia.ru/search',note:'Іменні справи з описів 16–37, родовідні книги з опису 51, абеткові покажчики й матеріали ревізій дворянства з описів 45 та 56–58.'},
 agad:{short:'АГАД',name:'Головний архів давніх актів у Варшаві',region:'Польща',fund:'Герольдія Королівства Польського',fundNames:{'1':'Збірка пергаментних документів','2':'Збірка паперових документів','4':'Коронна метрика','388':'Збірка Александра Чоловського','399':'Акти осіб і родин','448':'Архів Павловських'},fondLabel:'ШЛЯХЕТСЬКІ СПРАВИ ТА ГРАМОТИ',url:'https://www.agad.gov.pl/inwentarze/hero219x.xml',note:'Записи Коронної метрики про надання й підтвердження шляхетства, матеріали Герольдії та родові документи.'},
 ank:{short:'НАК',name:'Національний архів у Кракові',region:'Польща',fund:'Архів Адама Богуша',fond:'1416',url:'https://www.szukajwarchiwach.gov.pl/zespol/-/zespol/33334',note:'Родові документи Богушів із доказами шляхетства волинської гілки.'},
 oesta:{short:'АДА',name:'Австрійський державний архів у Відні',region:'Галичина й Буковина',fund:'Архів шляхетства',fondLabel:'ЗАГАЛЬНИЙ АДМІНІСТРАТИВНИЙ АРХІВ',url:'https://www.oesta.gv.at/ueber-uns/abteilungen/allgemeines-verwaltungsarchiv-finanz-und-hofkammerarchiv.html',requestUrl:'https://www.oesta.gv.at/benutzung/kontakt.html',unavailableCatalogue:{host:'archivinformationsystem.at',notice:'Онлайн-каталог архіву не відкривався під час перевірки 2 грудня 2026 р.'},note:'Іменні справи про визнання й надання шляхетства та реєстри шляхти Галичини й Буковини.'},
 lost:{short:'ДАДнО · історична згадка',name:'Державний архів Дніпропетровської області',region:'Катеринославська губернія',fund:'Катеринославське дворянське депутатське зібрання',fond:'227',url:'https://undiasd.archives.gov.ua/doc/reestr%20vtrachenux-1.pdf',status:'У реєстрі втрачених фондів',note:"Ф. 227 наведений у державному реєстрі втрачених фондів, с. 143: 29 справ за 1851–1916 рр. Історична згадка збережена в реєстрі джерел; доступних справ із цього фонду до книги не додано."}
};
let records=[],filtered=[],selected=null,page=0,letter='',savedOnly=false,listMode=false;
let saved=new Set();
const recordsById = new Map();
const catalogueSignatures = new Set();
const alphabet = 'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЮЯ';
const ukrainianOrder = new Intl.Collator('uk',{sensitivity:'base',numeric:true});
const casePage = $('casePage');
const indexPage = $('indexPage');
const titlePage = $('titlePage');
const book = $('book');
const bookWrap = $('bookWrap');
const bookSound = $('bookSound');
const magnifier = createBookMagnifier({ book, toggle: $('magnifierToggle'), returnButton: $('magnifierReturn'), lens: $('bookMagnifier'), copyPage: pageCopy, onPickUp: pickUpMagnifier });
const mobileBook = matchMedia('(max-width: 660px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activeTurn = null;
let pageDrag = null;
let ignoreDragClick = false;
let titleOpen = false;
let soundEnabled = true;
try { const value=JSON.parse(localStorage.getItem('shliakhta-bookmarks')||'[]'); if(Array.isArray(value))saved=new Set(value.filter(x=>typeof x==='string')); } catch {}
try { soundEnabled=localStorage.getItem('shliakhta-page-sound')!=='off'; } catch {}
const pageSize=()=>listMode?12:5;
function citation(record){
 const signature=record.signature?`${archives[record.archive].short}. ${record.signature}.`:`${archives[record.archive].short}. Ф. ${record.fond}. Оп. ${record.opis}. Спр. ${record.number}.`;
 const title=record.title||(record.name===`Справа ${record.number}`?'':record.name);
 const extent=record.leaves?`${record.leaves} арк.`:record.pages?`${record.pages} с.`:'';
 const description=[title,record.dates,extent].filter(Boolean).join(' · ');
 return [signature+(description?' '+description:''),record.source,
  ...(record.digital_sources||[]),...(record.familysearch_films||[])].join('\n');
}
const normalize=s=>String(s).toLocaleLowerCase('uk-UA').replace(/[’'`ʼ]/g,'').replace(/[.,;:–—/()-]/g,' ').replace(/\s+/g,' ').trim();
const normalizeSurname=s=>normalize(s).replace(/[іїы]/g,'и').replace(/[єёѣ]/g,'е').replace(/[ьъ]/g,'').replace(/ґ/g,'г');
const surnameKey=value=>normalizeSurname(value).split(' ').map(word=>word
 .replace(/^(.{2,}[сцз]к)(?:ий|ая|а|е|и|ого|ому|их|им|ими|ои|ою)$/,'$1')
 .replace(/^(.{2,}вич)(?:а|и|ив|у|ей)$/,'$1')
 .replace(/^(.{3,})(?:ого|ому|ий)$/,'$1')).join(' ');
const surnameInitial=name=>name[0]?.toLocaleUpperCase('uk-UA');
const surnameAt=(record,initial)=>
 (initial?record.indexedSurnames.find(name=>surnameInitial(name)===initial):record.surnames?.[0])||'';
function compareCases(left,right,initial='',rightInitial=initial){
 const a=surnameAt(left,initial),b=surnameAt(right,rightInitial);
 return Number(Boolean(b))-Number(Boolean(a))||ukrainianOrder.compare(a||left.name,b||right.name)
  ||ukrainianOrder.compare(left.name,right.name);
}
function frameQuery(record,query){
 const parts=normalize(query).split(' ').filter(Boolean);
 if(parts.length<=1)return query;
 const names=parts.filter(t=>!record.frameContext.includes(surnameKey(t))||record.indexReferenceKeys.includes(surnameKey(t)));
 return names.join(' ')||query;
}
function indexHeading(record,initial,query=''){
 if(record.frame_index){
  if(!initial&&!query)return record.name;
  const refs=indexReferencesFor(record,frameQuery(record,query||initial));
  const match=refs.find(ref=>!initial||surnameInitial(ref.surname)===initial);
  if(!match)return record.name;
  const tentative=refs.every(ref=>ref.surname!==match.surname||ref.possible);
  return (tentative?'Імовірно · ':'')+match.surname;
 }
 if(record.kind==='reference'&&record.scan_labels&&record.surnames?.length){
  const terms=surnameKey(query).split(' ').filter(t=>t.length>2);
  const names=record.surnames.filter(n=>(!initial||surnameInitial(n)===initial)
   &&terms.some(t=>surnameKey(n).startsWith(t)));
  return names.join(', ')||(initial?surnameAt(record,initial):'')||record.name;
 }
 const name=surnameAt(record,initial);
 return name&&!surnameKey(record.name).startsWith(surnameKey(name))?name:record.name;
}
function indexReferencesFor(record,query){
 const references=record.index_references||[];
 const terms=surnameKey(query).split(' ').filter(Boolean);
 if(!terms.length)return references;
 if(record.frame_index&&query.trim().length===1){
  return references.filter(ref=>surnameInitial(ref.surname)===surnameInitial(query.trim()));
 }
 const matches=references.filter((reference,i)=>{
  const name=record.indexReferenceKeys?.[i]??surnameKey(reference.surname);
  return terms.every(term=>name.includes(term));
 });
 if(!record.frame_index||matches.length<2)return matches;
 const exact=normalize(query);
 return matches.sort((a,b)=>Number(normalize(b.surname)===exact)-Number(normalize(a.surname)===exact));
}
function indexMatchLabel(record,query){
 if(!query||typedLetter(query))return '';
 if(record.frame_index){
  const refs=indexReferencesFor(record,frameQuery(record,query));
  if(!refs.length)return '';
  const count=new Set(refs.map(r=>r.page)).size;
  return `<small class="index-match">${refs.every(r=>r.signer)?'Підпис · ':''}${esc(record.name)} · ${count===1?'кадр '+refs[0].page:'кадрів '+count}</small>`;
 }
 const names=[...new Set(indexReferencesFor(record,query).map(ref=>ref.surname))];
 return names.length?`<small class="index-match">${esc(names.join(', '))} · у покажчику</small>`:'';
}
function caseNumber(value,archive){
 const number=value.toLocaleLowerCase('uk-UA').replace(/[\s–—-]/g,'').replace(/^0+(?=\d)/,'');
 return archive==='dahmo'?number.replace(/[a-h]$/,letter=>'абвгдеєж'['abcdefgh'.indexOf(letter)]):number.replace(/a$/,'а');
}
const kindLabels={personal:'Іменна або родова справа',reference:'Довідковий матеріал',unknown:'Справа'};
const surnameMatches=(entry,terms)=>[entry.display_name||entry.name,entry.name].some(name=>terms.every(term=>normalizeSurname(name).includes(term)));
const archiveLabel=r=>({case:'Картка справи в архіві',inventory:'Опис на сайті архіву',fund:'Довідка архіву'})[r.archive_scope];
function archiveAccess(record){
 const archive=archives[record.archive];
 const outage=archive.unavailableCatalogue;
 if(outage&&new URL(record.source).hostname.replace(/^www\./,'')===outage.host){
  return {url:archive.requestUrl,label:'Як подати запит до архіву',notice:outage.notice};
 }
 return {url:record.source,label:archiveLabel(record)};
}
const inventoryScanLabel=url=>({
 'uk.wikisource.org':'Скан опису у Вікіджерелах',
 'web.archive.org':'Збережена копія опису',
 'drive.google.com':'Оцифрований опис архіву',
})[new URL(url).hostname]||'Скан опису на сайті архіву';
function scanLabel(url,{digital_copy_partial:partial,copy_scope:scope,restricted_sources:restricted,scan_labels:labels}={}){
 if(labels?.[url])return esc(labels[url]);
 if(restricted?.includes(url))return 'Скани у FamilySearch · обмежений доступ';
 if(scope==='entry')return 'Скан запису на сайті архіву';
 if(scope==='book')return 'Скани книги на сайті архіву';
 const host=new URL(url).hostname;
 const label=partial?'Фрагмент справи':'Скани';
 if(host==='www.familysearch.org'){
  if(new URL(url).searchParams.get('imageGroupNumbers')?.includes('_'))return 'Скани справи у FamilySearch';
  return `${label} в родовідній бібліотеці`;
 }
 if(host==='uk.wikisource.org')return `${label} у Вікіджерелах`;
 if(host==='web.archive.org')return `${label} у збереженій копії сайту архіву`;
 return `${label} на сайті архіву`;
}
function documentLink(url,label,className=''){
 return `<a${className?` class="${className}"`:''} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function notify(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('toast').classList.remove('visible'),2800);}
function pickUpMagnifier(event){
 cancelPageTurn();
 if(event.type==='click'&&event.pointerType==='touch')notify('Торкніться тексту й пересувайте лупу за ручку.');
}
function saveState(){try{localStorage.setItem('shliakhta-bookmarks',JSON.stringify([...saved]));}catch{notify('Закладку збережено лише до закриття сторінки.');}$('savedCount').textContent=saved.size;}
function renderAlphabet(){$('alphabet').innerHTML=[['','Усі'],...[...alphabet].map(c=>[c,c])].map(([v,t])=>`<button data-letter="${v}" class="${v===letter?'active':''}" aria-pressed="${v===letter}">${t}</button>`).join('');}
const typedLetter=query=>query.length===1&&alphabet.includes(query.toLocaleUpperCase('uk-UA'))?query.toLocaleUpperCase('uk-UA'):'';
function filterRecords(keepSelected=false){
 clearTimeout(filterRecords.timer);
 cancelPageTurn();
 const query=$('search').value.trim(),a=$('archiveFilter').value,verification=$('verificationFilter').value,kind=$('kindFilter').value;
 const normalizedQuery=normalize(query);
 const exactSignature=catalogueSignatures.has(normalizedQuery);
 const tokens=normalizedQuery.split(' ').filter(Boolean);
 const possibleSignature=query.match(/^(?:([\p{L}]+)[\s-]+)?(\d+)[\s/–—-]+(\d+(?:\s*\(додатк\.\))?)[\s/–—-]+(\d+(?:[\s–—-]*[\p{L}])?)$/iu);
 const signature=possibleSignature&&(!possibleSignature[1]||Object.values(archives).some(a=>a.short.split(' ')[0].toUpperCase()===possibleSignature[1].toUpperCase()))?possibleSignature:null;
 const surnameTokens=tokens.map(normalizeSurname).filter(Boolean);
 const initial=typedLetter(query);
 const surnameTerms=surnameKey(query).split(' ').filter(Boolean);
 const matchesQuery=exactSignature ? r=>r.normalizedSignature===normalizedQuery : initial ? r=>r.surnameInitials.has(initial) : signature
  ? r=>(!signature[1]||archives[r.archive].short.split(' ')[0].toLocaleLowerCase('uk-UA')===signature[1].toLocaleLowerCase('uk-UA'))&&r.fond===caseNumber(signature[2])&&caseNumber(r.opis)===caseNumber(signature[3])&&caseNumber(r.number,r.archive)===caseNumber(signature[4],r.archive)
  : r=>tokens.every(t=>r.search.includes(t))||(surnameTokens.length&&r.surnameSearch?.some(name=>surnameTokens.every(t=>name.includes(t))))
   ||(surnameTerms.length&&(surnameTerms.every(t=>r.surnameKeys.some(name=>name.includes(t)))
     ||r.indexReferenceKeys.some(name=>surnameTerms.every(t=>name.includes(t)))));
 filtered=records.filter(r=>(!a||r.archive===a)&&(!kind||r.kind===kind)&&(!verification||(verification==='primary'?r.verification!=='transcription':r.verification===verification))&&(!savedOnly||saved.has(r.id))&&(!letter||r.surnameInitials.has(letter))&&matchesQuery(r));
 if(letter||initial)filtered.sort((a,b)=>compareCases(a,b,letter||initial));
 page=0;
 if(!keepSelected||!filtered.some(r=>r.id===selected?.id)) selected=filtered[0]||null;
 if(keepSelected&&selected)page=Math.floor(filtered.findIndex(r=>r.id===selected.id)/pageSize());
 render();
}
function render(){
 $('resultCount').textContent=`${format(filtered.length)} ${savedOnly?'у закладках':'записів'}`;
 $('savedNav').classList.toggle('active',savedOnly);$('savedNav').setAttribute('aria-pressed',String(savedOnly));
 const query=$('search').value.trim(),initial=letter||typedLetter(query);
 $('indexTitle').textContent=savedOnly?'Мої закладки':initial?`Прізвища на «${initial}»`:query?'Результати пошуку':'Іменний покажчик';
 renderAlphabet();renderIndex();renderCase();saveState();
}
function renderIndex(){
 magnifier.hide();
 const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize()));page=Math.max(0,Math.min(page,totalPages-1));
 const query=$('search').value.trim(),initial=letter||typedLetter(query);
 $('indexList').innerHTML=filtered.length?filtered.slice(page*pageSize(),(page+1)*pageSize()).map(r=>`<button class="case-row ${selected?.id===r.id?'chosen':''}" data-id="${esc(r.id)}" ${selected?.id===r.id?'aria-current="true"':''}><span><strong>${esc(indexHeading(r,initial,query))}</strong><small>${esc(archives[r.archive].short)} · ${esc(r.signature||`Ф. ${r.fond} · Оп. ${r.opis} · Спр. ${r.number}`)}${saved.has(r.id)?' · Закладка':''}</small>${indexMatchLabel(r,query)}</span><span class="row-date">${r.dates?esc(r.dates):'<span class="chevron right"></span>'}</span></button>`).join(''):`<div class="empty">${savedOnly?'Тут будуть ваші збережені справи. Натисніть на закладку у верхньому куті сторінки справи.':'За цим запитом справ не знайдено. Спробуйте частину прізвища або його історичне написання.'}<button id="resetFilters">${savedOnly?'Повернутися до каталогу':'Скинути фільтри'}</button></div>`;
 $('indexPagination').textContent=`${page+1} / ${format(totalPages)}`;
 $('prevIndex').disabled=page===0;$('nextIndex').disabled=page>=totalPages-1;
}
function caseMarkup(r){
 if(!r)return '<div class="case-empty"><img class="engraving" src="tree.svg" alt="" draggable="false"><h2>Історія чекає на відкриття</h2><p class="page-footnote">Оберіть справу в іменному покажчику.</p></div>';
 const a=archives[r.archive],hasName=r.name!==`Справа ${r.number}`;
 const [firstWord,...rest]=r.name.split(' ');
 const splitName=hasName&&r.kind==='personal';
 const heading=splitName&&!r.subject?firstWord:r.name;
 const moldovanInventory=r.archive==='anrm'&&r.fond==='88'&&['1','2'].includes(r.opis);
 const defaultSubtitle=moldovanInventory?'':'Справа про дворянське походження';
 const subtitle=r.subject||(splitName?(rest.join(' ')||defaultSubtitle):'');
 const description=r.title&&r.title!==r.name?r.title:'';
 const compact=r.name.length+description.length>120;
 const caseKind=r.entry?'Архівний запис':hasName?kindLabels[r.kind]:'Архівна справа';
 const facts=[r.dates,r.leaves?`${format(r.leaves)} арк.`:r.pages?`${format(r.pages)} с.`:null].filter(Boolean);
 const metadata=r.signature
  ? `<dl class="case-metadata archive-signature"><div><dt>АРХІВНИЙ ШИФР</dt><dd>${esc(r.signature)}</dd></div></dl>`
  : `<dl class="case-metadata"><div><dt>ФОНД</dt><dd>${esc(r.fond)}</dd></div><div><dt>ОПИС</dt><dd>${esc(r.opis)}</dd></div><div><dt>СПРАВА</dt><dd>${esc(r.number)}</dd></div></dl>`;
 const frameTerm=r.frame_index?frameQuery(r,$('search').value.trim()||letter):'';
 const matches=frameTerm?indexReferencesFor(r,frameTerm):[];
 const archiveCopy=matches[0]?.source||r.digital_sources?.[0];
 const containingFilm=r.familysearch_films?.[0];
 const filmLabel=r.digital_copy_partial?'Фрагмент справи на плівці FamilySearch':'Плівка зі справою у FamilySearch';
 const access=archiveAccess(r);
 const savedDescription=r.archive_scope==='inventory'&&r.inventory_scan?.startsWith('https://web.archive.org/web/')
  ?r.inventory_scan:null;
 const linkedDescription=savedDescription||(moldovanInventory?r.inventory_scan:null);
 const descriptionLinks=savedDescription
  ? documentLink(savedDescription,icon('book')+inventoryScanLabel(savedDescription),'source-link')+
    documentLink(access.url,access.label,'archive-description-link')
  : documentLink(access.url,icon('book')+access.label,'source-link')+
    (r.inventory_scan?documentLink(r.inventory_scan,inventoryScanLabel(r.inventory_scan),'archive-description-link'):'');
 const links=archiveCopy||containingFilm
  ? documentLink(archiveCopy||containingFilm,icon('book')+(matches.length?'Відкрити кадр '+matches[0].page:containingFilm&&!archiveCopy?filmLabel:scanLabel(archiveCopy,r)),'source-link')+
    documentLink(linkedDescription||access.url,linkedDescription?inventoryScanLabel(linkedDescription):access.label,'archive-description-link')
  : descriptionLinks;
 return `<div class="running-head case-running"><span>${esc((r.region||a.region).toLocaleUpperCase('uk-UA'))} · ${r.signature?esc(a.short):`ФОНД ${esc(r.fond)}`}</span><button class="save-case ${saved.has(r.id)?'saved':''}" id="saveCase" aria-label="${saved.has(r.id)?'Видалити із закладок':'Зберегти у закладки'}" aria-pressed="${saved.has(r.id)}" title="Зберегти справу">${icon('mark')}</button></div>
 <div class="case-reading${compact?' case-reading-compact':''}">
 <div class="case-top"><span class="case-kind">${esc(caseKind.toLocaleUpperCase('uk-UA'))}</span><h2 class="family-name${r.kind==='reference'||(r.subject&&r.name.length>30)?' reference-title':''}">${esc(heading)}</h2>${subtitle?`<p class="case-person">${esc(subtitle)}</p>`:''}<img class="engraving" src="tree.svg" alt="" draggable="false"></div>
 <div class="ornament-line" aria-hidden="true">❧</div>
 ${metadata}
 ${description?`<p class="case-description">${esc(description)}</p>`:''}
 ${facts.length?`<div class="case-facts">${facts.map(value=>`<span>${esc(value)}</span>`).join('')}</div>`:''}
 </div>
 <div class="archive-place"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 7 10-5 10 5M4 9h16M5 10v9m5-9v9m4-9v9m5-9v9M2 22h20M3 19h18"/></svg><div><strong>${esc(a.name)}</strong><p>${esc(a.fundNames?.[r.fond]||a.fund)}</p></div></div>
 <div class="case-actions"><div class="case-document-links">${links}${access.notice?`<p class="case-source-notice">${esc(access.notice)}</p>`:''}</div><button class="copy-button" id="copyCitation" aria-label="Скопіювати архівне посилання" title="Скопіювати архівне посилання">${icon('copy')}</button></div>
 <div class="case-foot"><span class="case-detail-links"><button class="source-detail" id="caseSources">${r.scan_labels&&!r.frame_index?'Джерела й окремі кадри':'Джерела справи'}</button>${r.index_references?.length?`<button class="source-detail" id="caseIndexReferences">${r.frame_index?'Прізвища й кадри':'Іменний покажчик'}</button>`:''}${r.surname_index?`<button class="source-detail" id="caseSurnames">Прізвища зі списку родів (${format(r.surname_index.verified_names)})</button>`:''}</span><span>Сторінка ${format(bookOrdinal(r)+1)}</span></div>${pageGrips}`;
}
const pageGrips='<span class="page-grip" aria-hidden="true"></span><span class="page-grip page-grip-left mobile-grip" aria-hidden="true"></span>';
function renderCase(){
 magnifier.hide();
 casePage.innerHTML=caseMarkup(selected);
 updateTurnControls();
 setBookProgress(titleOpen?0:bookProgress(selected));
}
function updateTurnControls(){
 const index=nextCaseIndex(0);
 const returnsToTitle=index===0&&!listMode;
 $('previousCase').disabled=index<0||index===0&&!returnsToTitle;
 $('previousCaseLabel').textContent=returnsToTitle?'До титульного аркуша':'Попередня справа';
 $('nextCase').disabled=index<0||index>=filtered.length-1;
}
function setTitleOpen(open){
 magnifier.hide();
 titleOpen=open;
 titlePage.hidden=!open;
 book.classList.toggle('title-open',open);
 indexPage.inert=open;
 casePage.inert=open;
 $('previousCase').parentElement.hidden=open;
 setBookProgress(open?0:bookProgress(selected));
}
function showIndexAfterTitle(){
 setTitleOpen(false);
 $('indexTitle').focus({preventScroll:true});
 indexPage.scrollIntoView({block:mobileBook.matches?'start':'nearest',behavior:reducedMotion.matches?'instant':'smooth'});
}
function returnToTitle(){
 setTitleOpen(true);
 history.replaceState(null,'',location.pathname+location.search);
 $('titleSheetHeading').focus({preventScroll:true});
 titlePage.scrollIntoView({block:mobileBook.matches?'center':'nearest',behavior:reducedMotion.matches?'instant':'smooth'});
}
function choose(id,scroll=true){
 const r=recordsById.get(id);if(!r)return;
 cancelPageTurn();
 if(titleOpen)setTitleOpen(false);
 selected=r;const n=filtered.findIndex(x=>x.id===r.id);if(n>=0)page=Math.floor(n/pageSize());
 if(listMode){listMode=false;$('book').classList.remove('list-mode');updateViewButtons();page=Math.floor(n/pageSize());}
 renderIndex();renderCase();history.replaceState(null,'',`#${encodeURIComponent(r.id)}`);
 if(scroll&&mobileBook.matches)casePage.scrollIntoView({behavior:reducedMotion.matches?'auto':'smooth',block:'start'});
}
function reset({archive='',keepAddress=false}={}){
 savedOnly=false;letter='';$('search').value='';$('archiveFilter').value=archive;
 $('verificationFilter').value='';$('kindFilter').value='';
 if(!keepAddress)history.replaceState(null,'',location.pathname);
 filterRecords();
}
function updateViewButtons(){$('bookView').classList.toggle('selected',!listMode);$('listView').classList.toggle('selected',listMode);$('bookView').setAttribute('aria-pressed',String(!listMode));$('listView').setAttribute('aria-pressed',String(listMode));}
function setView(list){cancelPageTurn();if(list&&titleOpen)setTitleOpen(false);listMode=list;book.classList.toggle('list-mode',list);updateViewButtons();updateTurnControls();page=0;renderIndex();}
function toggleSaved(){savedOnly=!savedOnly;filterRecords();}
const openDialog=(title,body)=>{$('dialogTitle').textContent=title;$('dialogBody').innerHTML=body;if(!$('infoDialog').open)$('infoDialog').showModal();};
function showInfo(type){
 if(type==='archives'){
  openDialog('Архіви та фонди',`<div class="coverage-note"><strong>Поточне покриття: ${format(records.length)} записів із ${new Set(records.map(r=>r.archive)).size} архівів.</strong><br>Оновлено 29 грудня 2026 року.</div><div class="archive-cards">${Object.entries(archives).map(([id,a])=>`<article class="archive-card"><div class="archive-kicker">${esc(a.short)} · ${esc(a.fondLabel||`ФОНД ${a.fond}`)}</div><h3>${esc(a.fund)}</h3><p><strong>${esc(a.name)}</strong></p><p class="filter-badge">${records.some(r=>r.archive===id)?format(records.filter(r=>r.archive===id).length)+' записів у книзі':esc(a.status)}</p><p>${esc(a.note)}</p>${records.some(r=>r.archive===id)?`<button data-archive="${id}">Переглянути справи</button>`:''}<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">Офіційне джерело</a>${id==='daho'?'<p><a href="https://archives.kh.gov.ua/?page_id=17942" target="_blank" rel="noopener noreferrer">Іменний покажчик архіву</a></p>':''}</article>`).join('')}</div>`);
 } else if(type==='sources'){
  openDialog('Джерела каталогу',`<div class="dialog-prose">
   <p>У каталозі ${format(records.length)} записів. У картці справи можна відкрити архівний опис і, за наявності, цифрову копію. Усі посилання конкретної картки зібрано в розділі «Джерела справи».</p>
   <p>Для записів із Вікіджерел дивіться <a href="https://uk.wikisource.org/" target="_blank" rel="noopener">Вікіджерела та їхніх дописувачів</a>. Тексти поширюються на умовах <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">ліцензії із зазначенням авторства й поширенням на тих самих умовах</a>.</p>
  </div>`);
 } else {
  openDialog('Книга родової пам’яті',`<div class="dialog-prose"><p>«Шляхта» збирає розпорошені відомості про іменні справи шляхетських і дворянських родів в одному пошуковому просторі. Кожна сторінка цієї книги веде до джерела.</p><h3>Від прізвища — до справи</h3><p>Введіть прізвище або його частину, ім’я чи шифр на кшталт «782 4 1». Пошук охоплює також історичні варіанти написання, які вже є в заголовку архівного запису. Перемикайте архіви й літери, щоб звузити результат. Натисніть на ім’я у покажчику — праворуч відкриється його справа.</p><h3>Гортайте та зберігайте</h3><p>Потягніть нижній правий кутик ліворуч, щоб перегорнути аркуш, або нижній лівий праворуч, щоб повернутися. Кутик можна потягнути мишею або пальцем. Також можна скористатися кнопками під книгою або стрілками клавіатури. Закладка у верхньому куті сторінки зберігає справу у вашому браузері. Закладки доступні на цьому пристрої; входу в обліковий запис не потрібно.</p><h3>Звертайтеся до першоджерела</h3><p>Кнопка внизу сторінки відкриває архівний запис або опис. Кнопка поряд копіює шифр, заголовок та посилання для дослідницьких нотаток. Для замовлення справи уточнюйте чинні умови роботи безпосередньо в архіві.</p><p>Дерево на сторінках — декоративний символ родової пам’яті, а не герб конкретного роду. Сайт є дослідницьким каталогом; він не замінює архівні оригінали.</p><p><button class="text-action" data-dialog="sources">Джерела каталогу</button></p><p><button type="button" class="analytics-settings" data-analytics-settings>Конфіденційність і аналітика</button></p></div>`);
 }
}
async function copyCitation(){
 if(!selected)return;const text=citation(selected);
 try{await navigator.clipboard.writeText(text);notify('Архівне посилання скопійовано.');}catch{openDialog('Архівне посилання',`<p class="paper-source">Виділіть та скопіюйте текст:</p><textarea class="fallback-copy" rows="5" readonly>${esc(text)}</textarea>`);$('dialogBody').querySelector('textarea').select();}
}
function applySearch(){filterRecords();if(titleOpen)setTitleOpen(false);}
$('search').addEventListener('input',()=>{letter='';clearTimeout(filterRecords.timer);filterRecords.timer=setTimeout(applySearch,180);});
$('searchButton').addEventListener('click',applySearch);
for(const id of ['archiveFilter','verificationFilter','kindFilter'])$(id).addEventListener('change',applySearch);
$('search').addEventListener('keydown',e=>{if(e.key==='Enter')applySearch();});
$('alphabet').addEventListener('click',e=>{const b=e.target.closest('[data-letter]');if(!b)return;letter=b.dataset.letter;if(typedLetter($('search').value.trim()))$('search').value='';filterRecords();});
$('indexList').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)choose(b.dataset.id);if(e.target.closest('#resetFilters'))reset();});
$('prevIndex').onclick=()=>{page--;renderIndex();};$('nextIndex').onclick=()=>{page++;renderIndex();};

function nextCaseIndex(offset){
 const index=filtered.findIndex(r=>r.id===selected?.id);
 return index<0 ? -1 : index+offset;
}
function bookOrdinal(record){
 const initial=letter||typedLetter($('search').value.trim());
 if(!initial||surnameAt(record,initial)===surnameAt(record))return record.ordinal;
 // Place a multi-surname record at its current index entry, in the order of the whole book.
 let lower=0,upper=records.length-1;
 while(lower<upper){
  const middle=Math.floor((lower+upper)/2);
  if(compareCases(record,records[middle],initial,'')>0)lower=middle+1;
  else upper=middle;
 }
 return lower;
}
function bookProgress(record){
 const end=records.length-1;
 if(!record||end<=0)return 0;
 // Make the first and last few leaves perceptible even in the full catalogue.
 const edge=Math.min(end/2,8);
 const index=bookOrdinal(record);
 return .64*index/end+.18*Math.min(index/edge,1)+.18*Math.max(1-(end-index)/edge,0);
}
function setBookProgress(progress){
 bookWrap.style.setProperty('--book-progress',progress);
}
function updateSoundControl(){
 const button=$('bookSoundToggle');
 button.setAttribute('aria-pressed',String(soundEnabled));
 button.querySelector('use').setAttribute('href',soundEnabled?'#i-sound':'#i-silent');
}
function playPageSound(){
 if(!soundEnabled)return;
 bookSound.currentTime=0;
 bookSound.play().catch(()=>{});
}
$('bookSoundToggle').addEventListener('click',()=>{
 soundEnabled=!soundEnabled;
 if(!soundEnabled)bookSound.pause();
 try { localStorage.setItem('shliakhta-page-sound',soundEnabled?'on':'off'); } catch {}
 updateSoundControl();
});
updateSoundControl();
function stopPageDrag(){
 if(!pageDrag)return;
 const {pointer}=pageDrag;
 pageDrag=null;
 book.classList.remove('is-dragging');
 if(book.hasPointerCapture(pointer))book.releasePointerCapture(pointer);
}
function cancelPageTurn(){
 stopPageDrag();
 if(!activeTurn)return;
 cancelAnimationFrame(activeTurn.frame);
 setBookProgress(activeTurn.fromStack);
 activeTurn.curl.remove();
 activeTurn=null;
 book.classList.remove('is-turning');
}
function pageCopy(page,markup=page.innerHTML){
 const copy=page.cloneNode(false);
 copy.removeAttribute('id');
 copy.inert=false;
 copy.hidden=false;
 copy.innerHTML=markup;
 copy.querySelectorAll('[id]').forEach(element=>element.removeAttribute('id'));
 copy.querySelectorAll('.page-grip').forEach(element=>element.remove());
 return copy;
}
function pageTurnPlan(offset){
 if(titleOpen)return offset>0?{source:titlePage,destination:selected,intro:true}:null;
 const source=offset>0||mobileBook.matches?casePage:indexPage;
 if(offset<0&&!listMode&&nextCaseIndex(0)===0)return {source,toTitle:true};
 const destination=filtered[nextCaseIndex(offset)];
 if(!destination)return null;
 return {source,destination};
}
function beginPageTurn(offset,plan,drag){
 const {source,destination,intro,toTitle}=plan;
 const mobile=mobileBook.matches;
 const mobileReverse=mobile&&offset<0;
 const incoming=toTitle?pageCopy(titlePage):pageCopy(casePage,caseMarkup(destination));
 const underneath=source===indexPage?pageCopy(indexPage,toTitle?'':indexPage.innerHTML):mobileReverse?pageCopy(casePage):incoming;
 if(toTitle&&source===indexPage)underneath.classList.add('curl-endpaper');
 const back=mobile?pageCopy(casePage,''):offset<0?incoming:pageCopy(indexPage);
 const curl=createPageCurl(book,source,underneath,back,mobileReverse?incoming:source);
 const rawY=drag?drag.y-curl.top:curl.height;
 const corner=drag?.grip||rawY<50||rawY>curl.height-50;
 const anchor={x:offset>0?curl.width:0,y:corner?(rawY<curl.height/2?0:curl.height):rawY};
 const foldAnchor=mobileReverse?{...anchor,x:curl.width}:anchor;
 activeTurn={offset,plan,curl,anchor,foldAnchor,mobileReverse,pull:anchor,frame:0,fromStack:intro?0:bookProgress(selected),toStack:bookProgress(destination)};
 book.classList.add('is-turning');
 drawTurn(activeTurn,anchor);
 return activeTurn;
}
function drawTurn(turn,pull){
 turn.pull=pull;
 // Bring the previous mobile leaf back from the left side of the binding.
 const foldPull=turn.mobileReverse?{x:pull.x-turn.curl.width,y:pull.y}:pull;
 turn.curl.draw(turn.foldAnchor,foldPull);
 const progress=Math.min(1,Math.abs(pull.x-turn.anchor.x)/(2*turn.curl.width));
 setBookProgress(turn.fromStack+(turn.toStack-turn.fromStack)*progress);
}
function applyTurn(plan){
 if(plan.intro)showIndexAfterTitle();
 else if(plan.toTitle)returnToTitle();
 else choose(plan.destination.id,false);
}
function finishPageTurn(turn,commit){
 const finish=()=>{
  if(activeTurn!==turn)return;
  cancelPageTurn();
  if(commit)applyTurn(turn.plan);
 };
 const {anchor,curl,offset}=turn;
 const from=turn.pull;
 const target={x:anchor.x-(commit?offset*2*curl.width:0),y:anchor.y};
 const distance=Math.hypot(target.x-from.x,target.y-from.y);
 if(commit)playPageSound();
 if(distance<1||reducedMotion.matches){finish();return;}
 const start=performance.now();
 const duration=160+420*Math.min(1,distance/(2*curl.width));
 function animate(now){
  const time=Math.min(1,(now-start)/duration);
  const eased=1-(1-time)**2.2;
  const lift=commit?Math.sin(time*Math.PI)*Math.sign(curl.height/2-anchor.y)*Math.min(90,distance*.15):0;
  drawTurn(turn,{x:from.x+(target.x-from.x)*eased,y:from.y+(target.y-from.y)*eased+lift});
  if(time===1)finish();
  else turn.frame=requestAnimationFrame(animate);
 }
 turn.frame=requestAnimationFrame(animate);
}
function turn(offset){
 if(activeTurn||pageDrag?.offset)return;
 const plan=pageTurnPlan(offset);
 if(!plan)return;
 magnifier.putDown();
 if(reducedMotion.matches||listMode){if(!listMode)playPageSound();applyTurn(plan);return;}
 finishPageTurn(beginPageTurn(offset,plan),true);
}
book.addEventListener('pointerdown',event=>{
 if(!event.isPrimary||event.button!==0)return;
 ignoreDragClick=false;
 if(activeTurn||pageDrag||event.shiftKey||listMode||magnifier.active)return;
 const surface=event.target.closest('.index-page,.case-page');
 if(!surface||event.target.closest('a,button:not(.case-row),input,textarea,select'))return;
 const grip=event.target.closest('.page-grip');
 pageDrag={pointer:event.pointerId,x:event.clientX,y:event.clientY,started:event.timeStamp,surface,grip,offset:0};
});
book.addEventListener('pointermove',event=>{
 const drag=pageDrag;
 if(!drag||drag.pointer!==event.pointerId)return;
 const dx=event.clientX-drag.x;
 const dy=event.clientY-drag.y;
 if(!drag.offset){
  if(!drag.grip&&Math.abs(dy)>=10&&Math.abs(dy)>Math.abs(dx)){stopPageDrag();return;}
  if(Math.abs(dx)<(drag.grip?5:10)||Math.abs(dx)<Math.abs(dy)*(drag.grip ? .25 : 1.25))return;
  const offset=dx<0 ? 1 : -1;
  const plan=pageTurnPlan(offset);
  const wrongCorner=drag.grip&&(drag.grip.classList.contains('page-grip-left')!==(offset<0));
  if(plan?.source!==drag.surface||wrongCorner){stopPageDrag();return;}
  ignoreDragClick=true;
  drag.offset=offset;
  // Touch already captures its starting element. Keeping it avoids retargeting the gesture mid-turn.
  if(event.pointerType!=='touch')book.setPointerCapture(event.pointerId);
  book.classList.add('is-dragging');
  if(event.pointerType==='mouse')window.getSelection()?.removeAllRanges();
  if(!reducedMotion.matches)beginPageTurn(offset,plan,drag);
 }
 if(activeTurn){
  const turn=activeTurn;
  const distance=Math.min(2*turn.curl.width,Math.max(0,-drag.offset*dx));
  const maxTilt=Math.min(turn.curl.height*.34,distance*1.25);
  const lift=Math.max(-maxTilt,Math.min(maxTilt,dy));
  cancelAnimationFrame(turn.frame);
  turn.frame=requestAnimationFrame(()=>drawTurn(turn,{x:turn.anchor.x-drag.offset*distance,y:turn.anchor.y+lift}));
 }
});
function releasePageDrag(event,cancelled=false){
 const drag=pageDrag;
 if(!drag||drag.pointer!==event.pointerId)return;
 stopPageDrag();
 if(!drag.offset)return;
 const distance=-drag.offset*(event.clientX-drag.x);
 const flick=distance>=34&&event.timeStamp-drag.started<180;
 const commit=!cancelled&&(distance>=Math.min(drag.surface.clientWidth*.24,110)||flick);
 if(activeTurn){cancelAnimationFrame(activeTurn.frame);finishPageTurn(activeTurn,commit);}
 else if(commit)turn(drag.offset);
}
book.addEventListener('pointerup',releasePageDrag);
book.addEventListener('pointercancel',event=>releasePageDrag(event,true));
book.addEventListener('lostpointercapture',event=>{
 if(event.target===book)releasePageDrag(event,true);
});
book.addEventListener('pointerleave',()=>{if(pageDrag&&!pageDrag.offset)stopPageDrag();});
window.addEventListener('resize',cancelPageTurn);
book.addEventListener('click',event=>{
 if(!ignoreDragClick||!event.detail)return;
 ignoreDragClick=false;
 event.preventDefault();
 event.stopPropagation();
},true);

$('turnTitle').onclick=()=>turn(1);
$('previousCase').onclick=()=>turn(-1);$('nextCase').onclick=()=>turn(1);
function caseSourcesMarkup(r){
 const access=archiveAccess(r);
 const copyLinks=(r.digital_sources||[]).map((url,i)=>`<li>${documentLink(url,scanLabel(url,r)+(r.digital_sources.length>1&&!r.scan_labels?.[url]?' · '+(i+1):''))}</li>`);
 const filmLinks=(r.familysearch_films||[]).map(url=>{
  const label='Плівка '+url.split('/').at(-1)+' у FamilySearch';
  return `<li>${documentLink(url,label)}${r.digital_copy_partial?' · фрагмент справи':''}</li>`;
 });
 const inventoryPage=r.archive==='anrm'&&r.fond==='88'&&['1','2'].includes(r.opis)&&r.source_page
  ?` · сторінка ${format(r.source_page)} у PDF`:'';
 const variants=(r.source_variants||[]).map(variant=>{
  const details=[variant.dates,variant.leaves?`${format(variant.leaves)} арк.`:null].filter(Boolean);
  if(!variant.title&&!variant.source&&!details.length)return '';
  const title=esc(variant.title||'Архівний опис');
  return `<li>${variant.source?documentLink(variant.source,title):title}${details.length?' · '+esc(details.join(' · ')):''}</li>`;
 }).filter(Boolean);
 const additional=(r.additional_sources||[]).filter(url=>!r.source_variants?.some(variant=>variant.source===url));
 const additionalLinks=additional.map((url,i)=>`<li>${documentLink(url,'Додаткове джерело архіву'+(additional.length>1?' '+(i+1):''))}</li>`);
 return `<div class="dialog-prose"><p>${documentLink(access.url,access.label)}</p>
 ${access.notice?`<p>${esc(access.notice)} Для запиту вкажіть шифр <strong>${esc(r.signature)}</strong>.</p>
 <p>${documentLink(r.source,'Спробувати відкрити запис в AIS')}</p>`:''}
 ${r.inventory_scan?`<p>${documentLink(r.inventory_scan,inventoryScanLabel(r.inventory_scan))}${inventoryPage}</p>`:''}
 ${variants.length?`<h3>Інші відомості за тим самим шифром</h3><ul>${variants.join('')}</ul>`:''}
 ${r.parallel_locations?.length?`<h3>Інші записи цього акта</h3><ul>${r.parallel_locations.map(location=>`<li>${esc(location)}</li>`).join('')}</ul>`:''}
 ${copyLinks.length?`<h3>Цифрові копії</h3><ul>${copyLinks.join('')}</ul>`:''}
 ${filmLinks.length?`<h3>Плівки зі справою</h3><ul>${filmLinks.join('')}</ul>`:''}
 ${r.name_index?`<p>${documentLink('https://archives.kh.gov.ua/?page_id=17942','Іменний покажчик архіву')}</p>`:''}
 ${additionalLinks.length?`<ul>${additionalLinks.join('')}</ul>`:''}</div>`;
}
function surnameResultsMarkup(index,query){
 const terms=normalizeSurname(query).split(' ').filter(Boolean);
 const groups=new Map();
 for(const entry of index.entries){
  if(entry.status!=='verified'||!surnameMatches(entry,terms))continue;
  if(!groups.has(entry.name))groups.set(entry.name,{name:entry.display_name||entry.name,pages:new Map()});
  const pages=groups.get(entry.name).pages;
  if(!pages.has(entry.page))pages.set(entry.page,[]);
  pages.get(entry.page).push(entry.row);
 }
 const ordered=[...groups.values()].sort((a,b)=>a.name.localeCompare(b.name,'uk'));
 const items=ordered.map(entry=>{
  const refs=[...entry.pages].map(([page,rows])=>{
   const numbered=rows.filter(row=>row!=null);
   const rowNumbers=numbered.length?`, ${numbered.length===1?'рядок':'рядки'} ${numbered.join(', ')}`:'';
   return documentLink(index.page_links[page],esc(`кадр ${page}${rowNumbers}`));
  });
  return `<li><strong>${esc(entry.name)}</strong> <span>${refs.join(' · ')}</span></li>`;
 });
 return items.length?`<ul class="surname-results">${items.join('')}</ul>`:'<p>У цьому списку збігів не знайдено.</p>';
}
function openSurnameIndex(record){
 const index=record.surname_index;
 const caseId=`${archives[record.archive].short} ${record.fond}/${record.opis}/${record.number}`;
 const query=$('search').value.trim();
 const terms=normalizeSurname(query).split(' ').filter(Boolean);
 const initial=terms.length&&index.entries.some(entry=>entry.status==='verified'&&surnameMatches(entry,terms))?query:'';
 openDialog(`Прізвища · ${caseId}`,`<div class="dialog-prose"><p>Джерело — рукописний алфавітний список родів у книзі. Посилання відкривають кадри списку.</p><label for="surnameInCase">Пошук у списку родів</label><input id="surnameInCase" class="surname-input" type="search" value="${esc(initial)}"><div id="surnameResults">${surnameResultsMarkup(index,initial)}</div></div>`);
 const input=$('surnameInCase');
 input.addEventListener('input',()=>{$('surnameResults').innerHTML=surnameResultsMarkup(index,input.value);});
 input.focus();
}
function openIndexReferences(record){
 const term=$('search').value.trim();
 const query=record.frame_index?frameQuery(record,term||letter):term;
 const initial=query&&indexReferencesFor(record,query).length?query:'';
 const items=value=>indexReferencesFor(record,value).map(ref=>{
  const frame=ref.page==null?'':`кадр ${ref.page}${ref.row==null?'':`, запис ${ref.row}`}`;
  const location=[frame,ref.signer?'підпис':'',ref.leaves?`арк. ${ref.leaves}`:''].filter(Boolean).join(' · ');
  const source=new URL(ref.source);
  if(source.hostname==='uk.wikisource.org'&&source.pathname.startsWith('/wiki/')&&/\.(pdf|djvu)$/i.test(source.pathname)){
   const title=decodeURIComponent(source.pathname.slice('/wiki/'.length));
   source.pathname='/w/index.php';
   source.search=new URLSearchParams({title,page:ref.page}).toString();
  }
  return `<li><strong>${ref.possible?'Імовірно · ':''}${esc(ref.surname)}</strong> <span>${documentLink(source.href,esc([ref.index,location].filter(Boolean).join(' · ')))}</span></li>`;
 }).join('');
 openDialog(record.frame_index?'Прізвища й кадри':'Іменний покажчик',`<div class="dialog-prose">${record.frame_index?`<p>${esc(record.name)}</p>`:''}<label for="surnameInCase">Прізвище в покажчику</label><input id="surnameInCase" class="surname-input" type="search" value="${esc(initial)}"><ul class="surname-results" id="surnameResults">${items(initial)}</ul><p id="emptyIndexResults" hidden>Збігів для цієї справи не знайдено.</p></div>`);
 const input=$('surnameInCase');
 input.addEventListener('input',()=>{
  const results=items(input.value);
  $('surnameResults').innerHTML=results;
  $('emptyIndexResults').hidden=Boolean(results);
 });
 input.focus();
}
$('casePage').addEventListener('click',e=>{
 if(e.target.closest('#saveCase')){if(!selected)return;if(saved.has(selected.id))saved.delete(selected.id);else saved.add(selected.id);saveState();if(savedOnly)filterRecords(true);else{renderIndex();renderCase();}}
 if(e.target.closest('#copyCitation'))copyCitation();
 if(e.target.closest('#caseSources')&&selected)openDialog('Джерела справи',caseSourcesMarkup(selected));
 if(e.target.closest('#caseIndexReferences')&&selected?.index_references?.length)openIndexReferences(selected);
 if(e.target.closest('#caseSurnames')&&selected?.surname_index)openSurnameIndex(selected);
});
let roomIsOpen = false;
let roomFocusTimer;
let wheelReleaseTimer;
let roomTouch;
let lampIsOn = true;
try { lampIsOn=localStorage.getItem('shliakhta-room-lamp')!=='off'; } catch {}
function updateLamp(){
 document.body.classList.toggle('lamp-is-on',lampIsOn);
 $('lampSwitch').setAttribute('aria-pressed',String(lampIsOn));
 $('lampSpot').setAttribute('aria-pressed',String(lampIsOn));
}
function toggleLamp(){
 lampIsOn=!lampIsOn;
 try { localStorage.setItem('shliakhta-room-lamp',lampIsOn?'on':'off'); } catch {}
 updateLamp();
}
$('lampSwitch').onclick=toggleLamp;
$('lampSpot').onclick=toggleLamp;
updateLamp();

function openRoom({animate=true,focus=true,fromWheel=false,showIndex=false}={}){
 if(roomIsOpen){if(showIndex&&titleOpen){cancelPageTurn();setTitleOpen(false);}return;}
 if(!showIndex&&listMode)setView(false);
 setTitleOpen(!showIndex);
 roomIsOpen=true;
 const moving=animate&&!reducedMotion.matches;
 document.body.classList.toggle('instant-room',!moving);
 document.body.classList.add('room-open');
 $('roomLanding').hidden=true;
 $('readingRoom').hidden=false;
 $('closedLedger').inert=true;
 $('lampSpot').tabIndex=-1;
 if(fromWheel)wheelReleaseTimer=setTimeout(()=>window.removeEventListener('wheel',onRoomWheel),moving?900:250);
 else window.removeEventListener('wheel',onRoomWheel);
 window.scrollTo(0,0);
 if(focus){
  roomFocusTimer=setTimeout(()=>{
   if(!$('readingRoom').contains(document.activeElement))$('readingTitle').focus({preventScroll:true});
  },moving?700:0);
 }
}
function closeRoom(){
 clearTimeout(roomFocusTimer);
 clearTimeout(wheelReleaseTimer);
 window.addEventListener('wheel',onRoomWheel,{passive:false});
 cancelPageTurn();
 magnifier.putDown();
 roomIsOpen=false;
 document.body.classList.remove('room-open','instant-room');
 $('readingRoom').hidden=true;
 $('roomLanding').hidden=false;
 $('closedLedger').inert=false;
 $('lampSpot').tabIndex=0;
 history.replaceState(null,'',location.pathname+location.search);
 window.scrollTo(0,0);
 $('openRoomButton').focus({preventScroll:true});
}
for(const id of ['openRoomButton','closedLedger']){
 $(id).onclick=()=>{playPageSound();openRoom();};
}
$('closeBook').onclick=closeRoom;
$('skipSearch').addEventListener('click',event=>{
 event.preventDefault();
 openRoom({animate:false,focus:false,showIndex:true});
 $('search').focus();
});
function onRoomWheel(event){
 if(event.ctrlKey||event.metaKey||$('infoDialog').open)return;
 if(roomIsOpen){if(event.cancelable)event.preventDefault();return;}
 if(event.deltaY<=3)return;
 if(event.cancelable)event.preventDefault();
 openRoom({fromWheel:true});
}
window.addEventListener('wheel',onRoomWheel,{passive:false});

document.addEventListener('touchstart',event=>{
 roomTouch=null;
 if(roomIsOpen||$('infoDialog').open||event.touches.length!==1||
    !event.target.closest('#roomScene, #openRoomButton'))return;
 const start=event.touches[0];
 roomTouch={id:start.identifier,x:start.clientX,y:start.clientY};
},{passive:true});
function onRoomTouchMove(event){
 if(!roomTouch||roomIsOpen||event.touches.length!==1||!event.cancelable)return;
 const touch=event.touches[0];
 const distance=roomTouch.y-touch.clientY;
 if(distance>8&&Math.abs(roomTouch.x-touch.clientX)<distance)event.preventDefault();
}
for(const id of ['roomScene','openRoomButton']){
 $(id).addEventListener('touchmove',onRoomTouchMove,{passive:false});
}
document.addEventListener('touchcancel',()=>{roomTouch=null;},{passive:true});
document.addEventListener('touchend',event=>{
 const start=roomTouch;
 roomTouch=null;
 if(!start||roomIsOpen||$('infoDialog').open||event.touches.length)return;
 const end=Array.from(event.changedTouches).find(touch=>touch.identifier===start.id);
 if(!end)return;
 const distance=start.y-end.clientY;
 if(distance<44||Math.abs(start.x-end.clientX)>distance*.72)return;
 if(event.cancelable)event.preventDefault();
 playPageSound();
 openRoom();
},{passive:false});

$('savedNav').onclick=()=>{
 const alreadySaved=!roomIsOpen&&savedOnly;
 openRoom({showIndex:true});
 if(!alreadySaved)toggleSaved();
};
$('tabSaved').onclick=()=>{openRoom({showIndex:true});savedOnly=true;filterRecords();};
$('tabAll').onclick=()=>{openRoom({showIndex:true});reset();};
$('catalogNav').onclick=()=>{reset();openRoom();};
$('bookView').onclick=()=>setView(false);$('listView').onclick=()=>setView(true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-dialog]');if(b)showInfo(b.dataset.dialog);const a=e.target.closest('[data-archive]');if(a){$('infoDialog').close();openRoom({showIndex:true});savedOnly=false;letter='';$('search').value='';$('archiveFilter').value=a.dataset.archive;$('verificationFilter').value='';$('kindFilter').value='';filterRecords();}});
$('closeDialog').onclick=()=>$('infoDialog').close();$('infoDialog').addEventListener('click',e=>{if(e.target===$('infoDialog')){const r=$('infoDialog').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('infoDialog').close();}});
document.addEventListener('keydown',e=>{
 if($('infoDialog').open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='/'&&!e.target.closest('input,select,textarea')){
  e.preventDefault();
  openRoom({animate:false,focus:false,showIndex:true});
  $('search').focus();
 }
 if(!roomIsOpen||e.target.closest('input,select,textarea,button,a'))return;
 if(e.key==='ArrowRight'){e.preventDefault();turn(1);}
 if(e.key==='ArrowLeft'){e.preventDefault();turn(-1);}
});
function openCatalogueLink(){
 let fragment;
 try { fragment=decodeURIComponent(location.hash.slice(1)); }
 catch { return false; }
 const archive=fragment.match(/^archive-([a-z]+)$/)?.[1];
 if(fragment==='search'||(archive&&Object.hasOwn(archives,archive))){
  openRoom({animate:false,focus:false,showIndex:true});
  reset({archive,keepAddress:true});
  $('search').focus({preventScroll:true});
  return true;
 }
 const record=recordsById.get(fragment);
 if(!record)return false;
 openRoom({animate:false,focus:false,showIndex:true});
 reset({keepAddress:true});
 choose(record.id,false);
 return true;
}
window.addEventListener('hashchange',openCatalogueLink);
async function init(){
 try{
  const response=await fetch('catalog.json?v=catalog-20261229-v7');
  if(!response.ok)throw new Error('catalog');
  records=await response.json();
  for(const record of records){
   const archive=archives[record.archive];
   if(record.frame_index){
    record.index_references=record.frame_index.flatMap(({page,source,names,possible,signers=[],possible_signers=[]})=>[
     ...names.map(surname=>({surname,page,source})),
     ...possible.map(surname=>({surname,page,source,possible:true})),
     ...signers.map(surname=>({surname,page,source,signer:true})),
     ...possible_signers.map(surname=>({surname,page,source,signer:true,possible:true}))
    ]).sort((a,b)=>ukrainianOrder.compare(a.surname,b.surname)||a.page-b.page);
   }
   const verified=record.surname_index?.entries.filter(entry=>entry.status==='verified')||[];
   const listedNames=verified.map(entry=>entry.display_name||entry.name);
   const referencedNames=(record.index_references||[]).map(entry=>entry.surname);
   const names=[...(record.surnames||[]),...listedNames];
   record.indexedSurnames=[...new Set([...names,...referencedNames])];
   record.surnameInitials=new Set(record.indexedSurnames.map(surnameInitial));
   record.surnameKeys=names.map(surnameKey);
   record.indexReferenceKeys=referencedNames.map(surnameKey);
   const alternateDescriptions=(record.source_variants||[]).map(v=>`${v.title||''} ${v.dates||''}`).join(' ');
   record.search=normalize(`${record.name} ${record.title||''} ${(record.surnames||[]).join(' ')} ${record.region||''} ${record.subject||''} ${record.archive==='cdiak'&&record.fond==='1219'?'':archive.fundNames?.[record.fond]||''} ${archive.name} ${archive.short} ${record.signature||''} ф ${record.fond} оп ${record.opis} спр ${record.number} ${record.dates||''} ${(record.aliases||[]).join(' ')} ${Object.values(record.scan_labels||{}).join(' ')} ${alternateDescriptions}`);
   if(record.frame_index){
    record.indexedSurnames.sort(ukrainianOrder.compare);
    record.frameContext=surnameKey([record.name,record.title,archive.short,archive.name,record.region,record.dates,
     record.fond,record.opis,record.number].join(' '));
    record.search+=' '+normalize(record.indexedSurnames.join(' '));
   }
   if(verified.length)record.surnameSearch=verified.flatMap(entry=>[entry.name,entry.display_name].filter(Boolean).map(normalizeSurname));
   recordsById.set(record.id,record);
   if(record.signature){
    record.normalizedSignature=normalize(record.signature);
    catalogueSignatures.add(record.normalizedSignature);
   }
   for(const id of record.alternate_ids||[])recordsById.set(id,record);
  }
  records.sort((a,b)=>compareCases(a,b));
  records.forEach((record,ordinal)=>{record.ordinal=ordinal;});
  saved=new Set([...saved].map(id=>recordsById.get(id)?.id||id));
  $('totalStat').textContent=format(records.length);
  $('archivesStat').textContent=new Set(records.map(r=>r.archive)).size;
  if(!openCatalogueLink())filterRecords();
 }catch{
  $('resultCount').textContent='Каталог не завантажився';
  $('indexList').innerHTML='<p class="empty">Не вдалося завантажити записи. Оновіть сторінку.</p>';
 }
}
init();
