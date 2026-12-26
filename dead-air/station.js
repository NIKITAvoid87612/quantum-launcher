'use strict';
const byId=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true" class="ico"><use href="#'+name+'"/></svg>';
const editions={'II':2,'III':3,'IV':4,'V':5,'VI':6,'VII':7};
const releases=[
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
const films=[7,'film',6,5,4,3,2].map(key=>{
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
const versions=byId('versions');
versions.innerHTML=releases.map(([v,title],i)=>'<button class="choice" aria-label="Версия '+v+'. '+title+'" aria-controls="release"><span>'+v+'</span><b>'+title+'</b></button>').join('');
function selectVersion(i){
 const [v,title,pic,body]=releases[i];
 [...versions.children].forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
 const movie=editions[v];
 const action=v==='VIII'?'<a class="btn primary" href="files/Dead-Air-8.exe?v=8-convoy" download>'+icon('down')+' Скачать 8.0</a>':movie?'<button class="btn ghost" data-video="'+movie+'">'+icon('go')+' Смотреть трейлер</button>':v==='I'?'<a href="images/first.jpg" target="_blank" rel="noopener" class="btn ghost">Кадр из первой версии</a>':'<button class="btn ghost" data-video="7">'+icon('go')+' Трейлер VII</button>';
 byId('release').classList.toggle('squad',v==='VIII');
 byId('release').innerHTML='<img loading="lazy" src="images/'+pic+'.jpg?v=8-convoy" alt=""><div class="release-meta">'+(i?'Версия '+v:'Версия 8.0 · Актуальная')+'</div><h3>'+title+'</h3><p>'+body+'</p>'+action;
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
 byId('saveVideo').download=item.key==='film'?'Dva-korotkih.mp4':'Dead-Air-'+key+'-trailer.mp4';
 screenEl.poster='images/'+item.photo+'.jpg';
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
