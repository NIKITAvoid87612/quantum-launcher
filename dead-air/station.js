'use strict';
const byId=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true" class="ico"><use href="#'+name+'"/></svg>';
const editions={'II':2,'III':3,'IV':4,'V':5,'VI':6,'VII':7};
const releases=[
 ['IX','Дикий перегон','rail9','Новые расследования в 12 районах, четыре вагона экспресса, мастерская Клёпки и шесть видов мутантов.'],
 ['VIII','Общая частота','squad','Собери отряд до пяти человек. Ищи улики в трёхэтажных корпусах 12 районов. По звуку выстрелов слышно, где напарник. Вдвоём вы оба увидите высадку «Рубежа». В дороге выбирай одну из двух радиостанций.'],
 ['7.1','Свободный обзор','7-6','Исправлено залипание камеры у края окна. При сбое захвата мыши игра автоматически переходит на резервное управление. В кабине можно сразу повернуть взгляд обратно от упора. Прогресс седьмой версии сохраняется.'],
 ['VII','Последний рейс','7-4','Открытый город вырос до 800 × 800 метров. В метро теперь 12 станций и 36 выходов. Егерь выдаёт 13 заданий, в том числе эвакуацию десятерых выживших. Каждый костюм по-своему выглядит на бойце.'],
 ['VI','Междуречье','6-5','С базы можно выехать в открытый город. Обыскивай квартиры, находи аномалии с помощью детектора и спускайся в метро за редкой добычей. После выброса ищи артефакты и продавай их Чижу.'],
 ['V','За гранью','5-8','Игра выходит отдельной программой для Windows. В кампании теперь 12 районов и 12 боссов. Веди машину сам, проезжай по Вантовому мосту и переключай камеру на вид от третьего лица.'],
 ['IV','Группа «Рубеж»','4-1','Вызови троих бойцов по рации. Подкрепление приедет на машине или спустится с вертолёта. В оружейной появились новые стволы и навесное оборудование.'],
 ['III','Позывной «Маяк»','3-3','У спасателей появилась база с торговцами, у Ворона — рация для связи со штабом. Маршрут расширился до шести районов, включая Серебряную арку и Замёрзшую стройку.'],
 ['II','Нулевая частота','2-4','Первые три района кампании связал поиск артефактов. Из гостиницы дорога ведёт к колесу обозрения, а затем к четвёртому энергоблоку. В снаряжении появились рюкзак и винтовка «Север-7».'],
 ['I','Гостиница «Полесье»','first','Первая вылазка на площадь Припяти. Чтобы выбраться, нужно включить генератор, забрать артефакт в вестибюле и добраться до точки эвакуации. Для тех, кто хочет остаться, есть оборона от бесконечных волн.']
];
const films=['seans',7,'film',6,5,4,3,2].map(key=>{
 if(key==='seans')return {key:'seans',type:'film',tag:'Фильм',title:'Последний сеанс',duration:'05:00',photo:'seans',path:'media/seans.mp4',about:'На старой плёнке сохранились несколько секунд из жизни одной семьи. Егерь обещал дочери показать, как смеялась её мама. За этим кадром он возвращается в Припять.',line:'Мёртвый эфир VIII · Русские субтитры'};
 if(key==='film')return {key:'film',type:'film',tag:'Фильм',title:'Два коротких',duration:'05:00',photo:'short',path:'media/dva.mp4',about:'Девять человек вернулись на базу. Ворон отправляется за десятым. Единственная зацепка — записанный на рацию голос Грача.',line:'Короткометражный фильм'};
 const [v,title,photo,about]=releases.find(([v])=>editions[v]===key);
 return {key:String(key),type:'trailer',tag:'Трейлер '+v,title,duration:'00:'+['','','10','18','45','32','32','32'][key],photo,path:'media/t'+key+'.mp4',about,line:'Мёртвый эфир '+v};
});
const posters=byId('posters'), more=byId('showMore'), tabs=[...document.querySelectorAll('[data-filter]')];
let chosen='all',expanded=false;
function renderFilms(){
 const items=films.filter(m=>chosen==='all'||m.type===chosen);
 const count=innerWidth>650&&innerWidth<=900?4:3;
 posters.innerHTML=items.slice(0,expanded?items.length:count).map(m=>
 '<button class="clip" data-video="'+m.key+'" aria-label="Смотреть. '+m.tag+'. '+m.title+', '+m.duration+'">'+
 '<span class="poster"><img loading="lazy" src="images/'+m.photo+'.jpg" alt=""><span class="category '+m.type+'">'+m.tag+'</span><span class="play">'+icon('go')+'</span><span class="duration">'+m.duration+'</span></span>'+
 '<span class="clipName">'+m.title+'</span><span class="clipDesc">'+m.line+'</span></button>').join('');
 more.hidden=items.length<=count;
 more.setAttribute('aria-expanded',expanded);
 more.textContent=expanded?'Свернуть архив':'Показать ещё '+(items.length-count);
 tabs.forEach(b=>b.setAttribute('aria-pressed',chosen===b.dataset.filter));
}
tabs.forEach(b=>b.onclick=()=>{chosen=b.dataset.filter;expanded=false;renderFilms()});
more.onclick=()=>{expanded=!expanded;renderFilms();if(!expanded)byId('movies').scrollIntoView()};
matchMedia('(min-width:651px) and (max-width:900px)').addEventListener('change',renderFilms);
renderFilms();
const fieldNotes=[
 ['rail9','Ночной экспресс','До следующей станции ровно минута. Пройди четыре вагона к сумке путейца. Пока колёса стучат, за окнами мелькают платформы, а из тамбура уже слышен рык.'],
 ['car9','Мастерская Клёпки','Поставь на грузовик турель «Стриж», спаренные колёса и стальные пластины. У каждой детали свой вес. Подбери один из четырёх моторов и береги машину, иначе придётся толкать её до КПП.'],
 ['case9','Двенадцать расследований','В гостинице ищи код сейфа, в порту перекачивай балласт, на «Дуге» лови чужой позывной. У каждого района своя головоломка. Место тайника с кристаллом меняется при новом выезде.'],
 ['dusk9','Шесть новых мутантов','Свистун и Ночной князь могут три минуты кружить над тобой, прежде чем спикировать. Держи оружие наготове и в домах. За дверью самой обычной квартиры может ждать засада.'],
 ['hero9','Снаряжение отряда','У шести комплектов брони теперь разные шлемы, оптика и защита плеч. Напарники видят твоё оружие со всеми обвесами. Метки бойцов показывают расстояние и исчезают, когда вы в разных локациях.']
];
function showExpedition(){
 const release=byId('release');
 release.innerHTML='<div class="field-slider"><button type="button" class="field-open" aria-label="Увеличить кадр"><img alt=""><span aria-hidden="true">⛶</span></button><div class="field-tools"><span id="fieldCount"></span><button aria-label="Предыдущий кадр" data-step="-1">←</button><button aria-label="Следующий кадр" data-step="1">→</button></div></div>'+
 '<div class="field-body"><div class="field-stamp"><span class="release-meta">IX &nbsp; / &nbsp; Дикий перегон</span><span class="current">Актуальная версия</span></div><h3></h3><p></p><div class="field-actions"><a class="btn primary" href="files/Dead-Air-9.zip?v=9-wild" download>'+icon('down')+' Скачать 9.0 · ZIP</a><a class="manual" href="files/Dead-Air-9-Guide.txt?v=9-wild" target="_blank" rel="noopener" download>Руководство ↓</a></div></div>';
 const view=byId('fieldView');
 let now=0;
 function step(dir=0){
  now=(now+dir+fieldNotes.length)%fieldNotes.length;
  const [pic,title,body]=fieldNotes[now];
  const src=galleryMedia(pic);
  [view.querySelector('img'),release.querySelector('img')].forEach(el=>{el.src=src;el.alt=title});
  byId('fieldCount').textContent='0'+(now+1)+'   /   0'+fieldNotes.length;
  release.querySelector('h3').textContent=title;
  release.querySelector('p').textContent=body;
  view.querySelector('h3').textContent=title;
 }
 const keys=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){step(e.key==='ArrowRight'?1:-1);e.preventDefault()}};
 step();
 release.querySelector('.field-open').onclick=()=>view.showModal();
 for(const target of [release,view]){
  target.onkeydown=keys;
  target.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
 }
 view.querySelector('.dismiss').onclick=()=>view.close();
 view.onclick=e=>{if(e.target===view)view.close()};
}
function galleryMedia(pic){return 'images/'+pic+'.jpg'}

const versions=byId('versions');
versions.innerHTML=releases.map(([v,title],i)=>'<button class="choice" aria-label="Версия '+v+'. '+title+'" aria-controls="release"><span>'+v+'</span><b>'+title+'</b></button>').join('');
function selectVersion(i){
 const [v,title,pic,body]=releases[i];
 [...versions.children].forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
 const movie=editions[v];
 byId('release').classList.toggle('expedition',i===0);
 if(!i){byId('release').classList.remove('squad');showExpedition();return}
 byId('release').onkeydown=null;
 const action=v==='VIII'?'<button class="btn ghost" data-video="seans">'+icon('go')+' Последний сеанс</button>':movie?'<button class="btn ghost" data-video="'+movie+'">'+icon('go')+' Смотреть трейлер</button>':v==='I'?'<a href="images/first.jpg" target="_blank" rel="noopener" class="btn ghost">Кадр из первой версии</a>':'<button class="btn ghost" data-video="7">'+icon('go')+' Трейлер VII</button>';
 byId('release').classList.toggle('squad',v==='VIII');
 byId('release').innerHTML='<img loading="lazy" src="images/'+pic+'.jpg?v=9-wild" alt=""><div class="release-meta">'+(i?'Версия '+v:'Версия 9.0 · Актуальная')+'</div><h3>'+title+'</h3><p>'+body+'</p>'+action;
}
[...versions.children].forEach((b,i)=>b.onclick=()=>selectVersion(i));selectVersion(0);
const radio=byId('radio'),theme=byId('theme');
theme.volume=.4;
byId('radio').querySelector('.wave').innerHTML=[5,14,9,21,32,14,19,7,16,24,41,28,12,17,8,24,33,13,22,10,19,6,12,5].map((h,i)=>'<i style="--h:'+h+'px;--d:-'+(i*7%13)/10+'s"></i>').join('');
function updateAudio(){
 const on=!theme.paused;
 radio.setAttribute('aria-pressed',on);radio.setAttribute('aria-label',(on?'Выключить':'Включить')+' музыку из меню игры');
 radio.querySelector('.radioicon').innerHTML=icon(on?'stop':'go');
}
function report(text){byId('status').textContent=text;clearTimeout(report.timer);report.timer=setTimeout(()=>byId('status').textContent='',4700)}
theme.onplay=theme.onpause=updateAudio;
radio.onclick=()=>theme.paused?theme.play().catch(()=>report('Не удалось включить радио. Проверь подключение.')):theme.pause();
const player=byId('player'),screenEl=byId('screen');
let restoreMusic=false;
function showFilm(key){
 const item=films.find(m=>m.key===key);if(!item)return;
 restoreMusic=!theme.paused;theme.pause();
 byId('playing').textContent=item.tag+'  /  '+item.title;
 byId('synopsis').textContent=item.about;
 byId('saveVideo').href=item.path;
 byId('saveVideo').download=key==='seans'?'Dead-Air-VIII-Posledniy-Seans.mp4':item.key==='film'?'Dva-korotkih.mp4':'Dead-Air-'+key+'-trailer.mp4';
 screenEl.poster='images/'+item.photo+'.jpg';
 screenEl.replaceChildren();
 if(key==='seans'){
  const track=document.createElement('track');
  track.kind='subtitles';track.label='Русский';track.srclang='ru';track.default=true;
  track.src='data:text/vtt;charset=utf-8;base64,V0VCVlRUCgoxCjAwOjAwOjAxLjQwMyAtLT4gMDA6MDA6MDUuNDQ2CtCf0LDQvywg0YLRiyDQu9Cw0LzQv9GDINGB0L7QttC20ZHRiNGMLiDQntC90LAg0YMg0L3QsNGBINC/0L7RgdC70LXQtNC90Y/Rjy4KCjIKMDA6MDA6MDUuNzAzIC0tPiAwMDowMDowOC40NjYK0J3Rgywg0LfQvdCw0YfQuNGCLCDQvdC1INC80L7RgNCz0LDQuS4KCjMKMDA6MDA6MTYuMTAzIC0tPiAwMDowMDoyMC4wMDYK0JXQs9C10YDRjCwg0YLRiyDQvdCw0YEg0YHRgNC10LTQuCDQvdC+0YfQuCDQsiDQutC40L3QviDQv9C+0LfQstCw0Ls/Cgo0CjAwOjAwOjIwLjE1MyAtLT4gMDA6MDA6MjQuNTY2CtCh0LzQvtGC0YDQuC4g0KHQvtGA0L7QuiDQu9C10YIg0LIg0L/QvtC00LLQsNC70LUsINCwCtC60YDRg9GC0LjRgiDQutCw0Log0LzQuNC70LXQvdGM0LrQuNC5LgoKNQowMDowMDoyNS4xNTMgLS0+IDAwOjAwOjI5LjY0NgrQn9C+0LPQvtC00LguINCi0Ysg0L7Qv9GP0YLRjCDQsiDQv9Cw0YDQuiDRgdC+0LHRgNCw0LvRgdGPPwrQmNC3LdC30LAg0Y3RgtC+0Lkg0L/Qu9GR0L3QutC4PwoKNgowMDowMDozMC4wNTMgLS0+IDAwOjAwOjM1LjUzNgrQotGLINCy0LXQtNGMINGB0LDQvNCwINC/0YDQvtGB0LjQu9CwLiDCq9Cf0LDQvywg0L/QvtC60LDQttC4LArQutCw0LrQsNGPINC80LDQvNCwINCx0YvQu9CwLCDQutC+0LPQtNCwINGB0LzQtdGP0LvQsNGB0YzCuy4KCjcKMDA6MDA6MzYuMTUzIC0tPiAwMDowMDozOC4yNzYK0J/QsNC/LCDRgtGLINC80L3QtSDQu9GD0YfRiNC1INGB0LDQvCDQstC10YDQvdC40YHRjC4KCjgKMDA6MDA6NDIuMjUzIC0tPiAwMDowMDo0NC43NjYK0KHQsNC00LjRgdGMLiDQryDQv9C+0LLQtdC00YMuCgo5CjAwOjAwOjQ4LjA1MyAtLT4gMDA6MDA6NTMuNTE2CtCvINCyINGC0L7QvCDQutC40L3QvtGC0LXQsNGC0YDQtSDQvNC10YXQsNC90LjQutC+0LwK0YDQsNCx0L7RgtCw0LsuINCQINC+0L3QsCDQsdC40LvQtdGC0Ysg0YDQstCw0LvQsC4KCjEwCjAwOjAwOjU0LjMwMyAtLT4gMDA6MDA6NTcuMjc2CtCYINGB0LrQvtC70YzQutC+INGA0LDQtyDRgtGLINC90LAg0L7QtNC40L0g0LHQuNC70LXRgiDQt9Cw0YjRkdC7PwoKMTEKMDA6MDA6NTcuNjAzIC0tPiAwMDowMTowMi4zNTYK0JTQtdCy0Y/RgtGMLiDQndCwINC00LXRgdGP0YLRi9C5INC+0L3QsCDRgdCw0LzQsCDRgdC+INC80L3QvtC5INC/0L7RiNC70LAuCgoxMgowMDowMTowMy45NTMgLS0+IDAwOjAxOjA2LjYyNgrQkCDRhNC40LvRjNC8LdGC0L4g0YXQvtGC0Ywg0L/QvtC80L3QuNGI0Yw/CgoxMwowMDowMTowOC44MDMgLS0+IDAwOjAxOjEyLjA0NgrQlNCwINGPINC90LAg0Y3QutGA0LDQvSDQvdC4INGA0LDQt9GDINC90LUg0LLQt9Cz0LvRj9C90YPQuy4KCjE0CjAwOjAxOjE1Ljk1MyAtLT4gMDA6MDE6MjAuNDg2CtCT0YDQsNGHLCDRjyDQstCw0YEg0LLQuNC20YMuINCd0LAg0L/Qu9C+0YnQsNC00Lgg0L/QvtC60LAK0YLQuNGF0L4uINCa0LDQuiDRgtCw0Lwg0L7RgtC10YY/CgoxNQowMDowMToyMC45NTMgLS0+IDAwOjAxOjI0LjEyNgrQo9C70YvQsdCw0LXRgtGB0Y8uINCf0LXRgNCy0YvQuSDRgNCw0Lcg0LfQsCDQvNC10YHRj9GGLgoKMTYKMDA6MDE6MjYuMTUzIC0tPiAwMDowMToyOS45OTYK0JjQtNC4INCy0LTQvtC70Ywg0YHRgtC10L3Riy4g0JfQsCDRg9Cz0LvQvtC8INGB0LvRg9C20LXQsdC90YvQuSDQstGF0L7QtC4KCjE3CjAwOjAxOjMyLjM1MyAtLT4gMDA6MDE6MzUuNDY2CtCX0LTQtdGB0Ywg0YLRgNC4INGN0YLQsNC20LAuINCi0LXQsdC1INC60YPQtNCwPwoKMTgKMDA6MDE6MzUuOTUzIC0tPiAwMDowMTo0MC4yNTYK0JIg0YHQsNC80YvQuSDQstC10YDRhS4g0J/QvtC0INC90L7Qs9C4INGB0LzQvtGC0YDQuCwg0YLQsNC8CtGB0YLRg9C/0LXQvdGM0LrQuCDQs9C90LjQu9GL0LUuCgoxOQowMDowMTo0Mi4yMDMgLS0+IDAwOjAxOjQ1LjAzNgrQktC+0YIg0Y3RgtC+INCy0YHRkSDRgtGLINGB0L3QuNC80LDQuz8KCjIwCjAwOjAxOjQ2LjIwMyAtLT4gMDA6MDE6NTAuNDc2CtCi0YPRgiDQstC10YHRjCDQs9C+0YDQvtC0LiDQodCy0LDQtNGM0LHRiywK0LLRi9C/0YPRgdC60L3Ri9C1LCDQn9C10YDQstC+0LzQsNC5Li4uCgoyMQowMDowMTo1MS42NTMgLS0+IDAwOjAxOjU2LjA3NgrQodC70YPRiNCw0LksINGC0YPRgiDQutC+0YDQvtCx0LrQsCDRgSDQutGA0LDRgdC90L7QuQrQv9C+0LvQvtGB0LrQvtC5LiDQm9C10YLQviwg0LLQvtGB0LXQvNGM0LTQtdGB0Y/RgiDQv9GP0YLRi9C5LgoKMjIKMDA6MDE6NTYuMzUzIC0tPiAwMDowMTo1OS4wNDYK0KDQvtC00L3QsNGPINC80L7Rjy4uLiDQndCw0YjQu9Cw0YHRjC4KCjIzCjAwOjAyOjAwLjA1MyAtLT4gMDA6MDI6MDMuODk2CtCaINGB0LXQsdC1INCyINGA0Y7QutC30LDQuiDRg9Cx0LXRgNC4LiDQoyDQvNC10L3RjyDRgNGD0LrQuCDQtNGA0L7QttCw0YIuCgoyNAowMDowMjowNC4zNTMgLS0+IDAwOjAyOjA2LjUxNgrQldGB0YLRjCwg0LrQuNC90L7QvNC10YXQsNC90LjQui4KCjI1CjAwOjAyOjA4Ljk1MyAtLT4gMDA6MDI6MTMuNTg2CtCT0YDQsNGHLCDRh9GC0L4g0YMg0LLQsNGBINGC0LDQvD8g0KMg0LzQtdC90Y8g0LLRgdGPCtC/0LvQvtGJ0LDQtNGMINC60YDQsNGB0L3QsNGPIQoKMjYKMDA6MDI6MTQuNDUzIC0tPiAwMDowMjoxNy4yOTYK0KLQuNGF0L4uINCd0LAg0LvQtdGB0YLQvdC40YbQtSDQutGC0L4t0YLQviDQtdGB0YLRjC4KCjI3CjAwOjAyOjE5Ljk1MyAtLT4gMDA6MDI6MjIuNzQ2CtCd0LDQt9Cw0LQuINCn0LXRgNC10Lcg0LHQvtC60L7QstGD0Y4g0LTQstC10YDRjC4KCjI4CjAwOjAyOjI1LjMwMyAtLT4gMDA6MDI6MjYuNzgwCtCS0LjQttGDINC80LDRiNC40L3RgyEKCjI5CjAwOjAyOjMxLjY1MyAtLT4gMDA6MDI6MzQuNTM2CtCT0YDQsNGHLCDRgdC70LXQstCwISDQodC70LXQstCwINC10YnRkSDQtNCy0L7QtSEKCjMwCjAwOjAyOjM5LjcwMyAtLT4gMDA6MDI6NDIuMjE2CtCvINC/0YPRgdGC0L7QuSEg0J/RgNC40LrRgNC+0Lkg0LzQtdC90Y8hCgozMQowMDowMjo0Ni4yMDMgLS0+IDAwOjAyOjQ5Ljg3NgrQo9GF0L7QtNC40YLQtSDRgSDQv9C70L7RidCw0LTQuCwg0YMg0LLQsNGBINC30LAK0LrQvtC70LXRgdC+0Lwg0YfRgtC+LdGC0L4g0L7Qs9GA0L7QvNC90L7QtSEKCjMyCjAwOjAyOjU2LjA1MyAtLT4gMDA6MDI6NTcuNTMwCtCb0L7QttC40YHRjCEKCjMzCjAwOjAzOjAyLjc1MyAtLT4gMDA6MDM6MDQuMjMwCtCV0LPQtdGA0YwhCgozNAowMDowMzowNi42MDMgLS0+IDAwOjAzOjEwLjI4NgrQrdC5ISDQodC80L7RgtGA0Lgg0L3QsCDQvNC10L3Rjy4g0KHQtdC50YfQsNGBLCDRgdC10LnRh9Cw0YEK0Y8g0YLQtdCx0Y8g0L/QvtC00L3QuNC80YMuCgozNQowMDowMzoxMC45NTMgLS0+IDAwOjAzOjEzLjYxNgrQodGC0L7QuS4uLiDQlNCw0Lkg0L/QtdGA0LXQtNC+0YXQvdGD0YLRjC4KCjM2CjAwOjAzOjE0LjEwMyAtLT4gMDA6MDM6MTcuMDk2CtCU0LAg0LrQsNC60L7QuSDQv9C10YDQtdC00L7RhdC90YPRgtGMPyDQktC+0YIg0LbQtSDQvNCw0YjQuNC90LAuCgozNwowMDowMzoxNy40MDMgLS0+IDAwOjAzOjIxLjg0NgrQotCw0Lwg0LIg0LrQvtC90YbQtS4uLiDQntC90LAg0LrQsNC80LXRgNGDINGDINC80LXQvdGPINC30LDQsdGA0LDQu9CwLgoKMzgKMDA6MDM6MjIuNzUzIC0tPiAwMDowMzoyNi42ODYK0J3QtSDQstGL0LrQu9GO0YfQsNC5INGB0YDQsNC30YMuINCU0LDQuSDQm9Cw0LTQutC1INC00L7RgdC80L7RgtGA0LXRgtGMLgoKMzkKMDA6MDM6MjcuMDUzIC0tPiAwMDowMzoyOS40ODYK0KHQsNC8INC/0L7QutCw0LbQtdGI0YwuINCh0LvRi9GI0LjRiNGMPwoKNDAKMDA6MDM6MzEuOTUzIC0tPiAwMDowMzozMy40MzAK0JXQs9C10YDRjD8uLgoKNDEKMDA6MDM6MzYuMzUzIC0tPiAwMDowMzo0MC4xNzYK0JPRgNCw0YcsINC+0YLQstC10YLRjCEg0J/QsNC/0LAg0YEg0YLQvtCx0L7QuT8KCjQyCjAwOjAzOjQ2Ljc1MyAtLT4gMDA6MDM6NDkuMDQ2CtCf0LDQv9CwLCDRgtGLINC80LXQvdGPINGB0LvRi9GI0LjRiNGMPwoKNDMKMDA6MDM6NTkuNjAzIC0tPiAwMDowNDowMS43NzYK0J7QvSDRh9GC0L4t0L3QuNCx0YPQtNGMINGB0LrQsNC30LDQuz8KCjQ0CjAwOjA0OjAzLjQ1MyAtLT4gMDA6MDQ6MDcuODA2CtCh0LrQsNC30LDQuywg0YfRgtC+0LHRiyDRjyDQvdC1INCy0YvQutC70Y7Rh9Cw0LsuINCn0YLQvtCx0YsK0YLRiyDQtNC+INC60L7QvdGG0LAg0LTQvtGB0LzQvtGC0YDQtdC70LAuCgo0NQowMDowNDowOS4xMTMgLS0+IDAwOjA0OjExLjQyNgrQktC60LvRjtGH0LDQuS4g0K8g0LPQvtGC0L7QstCwLgoKNDYKMDA6MDQ6MjMuODAzIC0tPiAwMDowNDoyNi44MTYK0JPQvtGB0L/QvtC00LguLi4g0JrQsNC6INGPINC90LAg0L3QtdGRINC/0L7RhdC+0LbQsC4KCjQ3CjAwOjA0OjMwLjk1MyAtLT4gMDA6MDQ6MzMuOTE2CtCh0LzQvtGC0YDQuC4g0J7QvdCwINGDINC90LXQs9C+INC60LDQvNC10YDRgyDQsdC10YDRkdGCLgoKNDgKMDA6MDQ6NDIuMTUzIC0tPiAwMDowNDo0NC44NzYK0JfQtNGA0LDQstGB0YLQstGD0LksINC/0LDQv9CwLgo=';
  screenEl.appendChild(track);
 }
 screenEl.src=item.path;player.showModal();screenEl.play().catch(()=>{});
}
screenEl.onerror=()=>{if(screenEl.hasAttribute('src'))byId('synopsis').textContent='Если ролик не загружается, скачай его в формате MP4.'};
document.addEventListener('click',e=>{
 const clip=e.target.closest('[data-video]');if(clip)showFilm(clip.dataset.video);
});
byId('close').onclick=()=>player.close();
player.addEventListener('click',e=>{if(e.target===player){const r=player.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)player.close()}});
player.addEventListener('close',()=>{screenEl.pause();screenEl.removeAttribute('src');screenEl.load();if(restoreMusic)theme.play().catch(()=>{});restoreMusic=false});
const menu=byId('nav'),burger=byId('hamburger');
function toggleMenu(show){menu.classList.toggle('open',show);burger.setAttribute('aria-expanded',show);burger.innerHTML=icon(show?'x':'bars')}
burger.onclick=()=>toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(burger)&&menu.classList.contains('open'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggleMenu(false);burger.focus()}});
const navEntries=[...menu.children].map(a=>[a,document.querySelector(a.hash)]);
function highlight(){
 const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 let active=navEntries[0][0];for(let [a,part] of navEntries)if(bottom||part.getBoundingClientRect().top<=Math.min(190,innerHeight*.32))active=a;
 for(let [a] of navEntries)if(a===active){if(!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location')}else a.removeAttribute('aria-current')
}
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);highlight();
byId('keys').innerHTML=[['WASD','Движение и вождение'],['Shift','Бег или ускорение'],['E','Действие'],['F3','Смена камеры'],['ЛКМ','Огонь'],['ПКМ','Прицел'],['1–3','Оружие'],['R','Перезарядка'],['4','Детектор'],['5','Связь со штабом'],['V','Голос рядом'],['B','Голосовая рация'],['K','Авторадио'],['J','Приказ подмоге'],['Y','Чат отряда'],['F6 / F7','Принять / отклонить'],['U','Удар или смена хвата'],['N','Бронепластины'],['H','Аптечка'],['Q','Бросить болт'],['M','Карта'],['L','Журнал заданий'],['I','Рюкзак'],['Esc','Пауза']].map(([key,name])=>'<div><kbd>'+key+'</kbd>'+name+'</div>').join('');

const coop=byId('coop');
function openCoop(){
 coop.open=true;
 requestAnimationFrame(()=>coop.scrollIntoView({block:'start'}));
}
document.querySelector('a[href="#coop"]').addEventListener('click',openCoop);
window.addEventListener('hashchange',()=>{if(location.hash==='#coop')openCoop()});
if(location.hash==='#coop')openCoop();
