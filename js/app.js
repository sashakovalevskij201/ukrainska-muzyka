const posterInner='<span class="pz-o">✦ ✦ ✦</span><span class="pz-t">Мадам Баттерфляй</span><span class="pz-c">Композитор — Джакомо Пуччіні</span><span class="pz-r"></span><span class="pz-s">Соломія Крушельницька — партія Чіо-Чіо-сан</span><span class="pz-p">Театр Grande, Брешія, 1904 рік</span><span class="pz-f">Стилізована реконструкція</span>';
// ---- Кімната Оксани Линів: концертні афіші ----
const CONC=[
 {id:"ol-bay",t:"Байройтський фестиваль",sub:"«Летючий голландець»",place:"Німеччина · 2021",img:"images/bayreuth.png"},
 {id:"ol-bol",t:"Teatro Comunale di Bologna",sub:"Музична директорка",place:"Італія · 2022–2025",img:"images/bologna.png"},
 {id:"ol-met",t:"Metropolitan Opera",sub:"«Турандот»",place:"Нью-Йорк, США · 2024",img:"images/met.png",out:"Поза межами Європи"}];
const cpInner=c=>`<span class="cp-img"><img src="${c.img}" alt="" onerror="this.remove()"></span><span class="cp-o">✦ ✦ ✦</span><span class="cp-t">${c.t}</span><span class="cp-w">${c.sub}</span><span class="cp-r"></span><span class="cp-p">${c.place}</span>${c.out?`<span class="cp-b">${c.out}</span>`:""}`;
const olItems='<button class="pframe" type="button" data-ex="ol-portrait" aria-label="Портрет Оксани Линів — відкрити довідку"><span class="pic"><img src="images/lyniv.png" alt="Портрет Оксани Линів" onerror="this.remove()"></span><span class="plate">Оксана Линів<small>Диригентка</small></span></button>';
const olZone='<div class="zone"><div class="crow">'+CONC.map(c=>`<button class="cposter${c.out?" out":""}" type="button" data-ex="${c.id}" aria-label="Афіша: ${c.t} — відкрити">${cpInner(c)}</button>`).join("")+'</div><button class="ltab" type="button" data-ex="ol-fest">Український музичний талант</button></div>';
const EXHIBITS={
 "kr-portrait":{title:"Соломія Крушельницька",dates:"1872–1952",img:"images/krushelnytska.png",alt:"Портрет Соломії Крушельницької",
  paras:["Соломія Крушельницька (1872–1952) — видатна українська оперна співачка, лірико-драматичне сопрано.","Удосконалювала вокальну майстерність у Мілані та Відні, виступила на провідних оперних сценах Європи.","Її репертуар налічував понад 60 оперних партій, а голос мав діапазон майже три октави."]},
 "kr-poster":{title:"«Мадам Баттерфляй»",dates:"Травень 1904 · Брешія",poster:1,
  paras:["Перша прем’єра опери «Мадам Баттерфляй» у міланській La Scala зазнала невдачі.","У травні 1904 року відбулася друга постановка в театрі Grande у Брешії за участю Соломії Крушельницької.","Саме ця вистава допомогла опері здобути успіх і визнання."]}
,
 "sl-portrait":{title:"Василь Сліпак",dates:"1974–2016",img:"images/slipak.png",alt:"Портрет Василя Сліпака",
  paras:["Василь Сліпак (1974–2016) — видатний український оперний співак (бас-баритон, контртенор), соліст Паризької національної опери.","Учасник Революції Гідності та бойових дій на сході України, Герой України."]},
 "sl-score":{title:"Партитура",dates:"1994",img:"images/partitura.png",alt:"Нотна партитура кантати П’єро мертвопетлює",
  paras:["Василь Сліпак — український оперний співак, який на початку кар’єри володів рідкісним голосом контртенора.","У 1994 році став першим виконавцем камерної кантати Олександра Козаренка «П’єро мертвопетлює» (на вірші Михайля Семенка), написаної спеціально для його унікального тембру.","Того ж року 19-річний студент Львівського вищого музичного інституту ім. М. Лисенка здобув Гран-прі та приз глядацьких симпатій на міжнародному вокальному конкурсі у французькому Клермон-Феррані."]},
 "sl-1974":{title:"Народився у Львові",dates:"Хроніка",year:"1974",paras:["1974 року Василь Сліпак народився у Львові."]},
 "sl-1983":{title:"Хорова капела «Дударик»",dates:"Хроніка",year:"1983–1994",paras:["Упродовж 1983–1994 років Василь Сліпак співав у хоровій капелі «Дударик»."]},
 "sl-1994":{title:"Гран-прі у Франції",dates:"Хроніка",year:"1994",paras:["1994 року Василь Сліпак здобув Гран-прі міжнародного конкурсу у Франції.","Того ж року став першим виконавцем камерної кантати Любомира Козаренка «П’єро мертвопетлює»."]},
 "sl-1997":{title:"Паризька національна опера",dates:"Хроніка",year:"1997",paras:["1997 року Василя Сліпака зарахували до Паризької національної опери."]},
 "sl-2016":{title:"Загинув, захищаючи Україну",dates:"Хроніка",year:"2016",paras:["2016 року Василь Сліпак загинув, захищаючи Україну."]},
 "sl-2017":{title:"Герой України",dates:"Хроніка",year:"2017",paras:["2017 року Василю Сліпаку посмертно присвоєно звання Героя України."]}
 ,
 "ol-portrait":{title:"Оксана Линів",dates:"Диригентка",img:"images/lyniv.png",alt:"Портрет Оксани Линів",
  paras:["Оксана Линів — українська диригентка європейських сцен.","У 2021 році стала першою жінкою-диригенткою за 145-річну історію Байройтського фестивалю.","У 2022–2025 роках була музичною директоркою Teatro Comunale di Bologna, а у 2024 році дебютувала в Metropolitan Opera."]},
 "ol-bay":{title:"Байройтський фестиваль",dates:"Німеччина · 2021",cpos:"ol-bay",
  paras:["<b>Подія:</b> опера Ріхарда Вагнера «Летючий голландець».","<b>Театр:</b> Байройтський фестиваль · <b>Країна:</b> Німеччина · <b>Рік:</b> 2021","<b>Значення:</b> Оксана Линів стала першою жінкою-диригенткою за 145-річну історію фестивалю. Вона диригувала постановкою, що відкрила фестиваль."]},
 "ol-bol":{title:"Teatro Comunale di Bologna",dates:"Італія · 2022–2025",cpos:"ol-bol",
  paras:["<b>Подія:</b> посада музичної директорки театру.","<b>Театр:</b> Teatro Comunale di Bologna · <b>Країна:</b> Італія · <b>Роки:</b> 2022–2025","<b>Значення:</b> Оксана Линів стала першою жінкою на цій посаді в історії театру."]},
 "ol-met":{title:"Metropolitan Opera",dates:"Нью-Йорк, США · 2024",cpos:"ol-met",
  paras:["<b>Подія:</b> опера Джакомо Пуччіні «Турандот» — дебют Оксани Линів у театрі.","<b>Театр:</b> Metropolitan Opera · <b>Країна:</b> США (Нью-Йорк) · <b>Рік:</b> 2024","<b>Значення:</b> перша українська диригентка, яка виступила в Metropolitan Opera.","<span class=\"outb\">Міжнародне досягнення поза межами Європи</span>"]},
 "ol-fest":{title:"Український музичний талант",dates:"Внесок у розвиток музики",year:"LvivMozArt",
  paras:["Оксана Линів заснувала фестиваль LvivMozArt і Молодіжний симфонічний оркестр України.","Це показує не лише її виступи за кордоном, а й внесок у розвиток української музики."]}
};
// ---- Кімната Сліпака: стійка з партитурою та хроніка ----
const slStand='<button class="sstand" type="button" data-ex="sl-score" aria-label="Партитура — відкрити довідку"><span class="stand"><i class="sd"></i><i class="sp"></i><i class="sb"></i></span><em>Партитура</em></button>';
const SL_TL=[["sl-1974","1974","Народився у Львові"],["sl-1983","1983–1994","Капела «Дударик»"],["sl-1994","1994","Гран-прі у Франції"],["sl-1997","1997","Паризька національна опера"],["sl-2016","2016","Загинув, захищаючи Україну"],["sl-2017","2017","Герой України"]];
const slTimeline='<div class="tl" role="group" aria-label="Хроніка Василя Сліпака"><b class="tlh">Хроніка</b>'+SL_TL.map(t=>`<button class="tn" type="button" data-ex="${t[0]}"><i></i><b>${t[1]}</b><span>${t[2]}</span></button>`).join("")+'</div>';
// ---- Конфігурація кімнат підготовки: щоб додати нового артиста — додайте елемент ----
const DRESSINGS=[
 {id:"kr",cls:"kr",name:"Соломія Крушельницька",tag:"Кімната підготовки",colors:["#7a1d3a","#2d2d4a","#c9a45e","#e8d8c0","#5a1a1a"],slots:[],items:`<button class="pframe" type="button" data-ex="kr-portrait" aria-label="Портрет Соломії Крушельницької — відкрити біографію"><span class="pic"><img src="images/krushelnytska.png" alt="Портрет Соломії Крушельницької" onerror="this.remove()"></span><span class="plate">Соломія Крушельницька<small>1872–1952</small></span></button><button class="poster" type="button" data-ex="kr-poster" aria-label="Афіша опери Мадам Баттерфляй — відкрити історію">${posterInner}</button>`},
 {id:"sl",cls:"sl",name:"Василь Сліпак",tag:"Кімната підготовки",colors:["#1a1a1a","#3a4a52","#6b5a3a","#d8d2c4"],slots:[],items:`<button class="pframe" type="button" data-ex="sl-portrait" aria-label="Портрет Василя Сліпака — відкрити довідку"><span class="pic"><img src="images/slipak.png" alt="Портрет Василя Сліпака" onerror="this.remove()"></span><span class="plate">Василь Сліпак<small>1974–2016</small></span></button>${slStand}${slTimeline}`},
 {id:"ol",cls:"ol",name:"Оксана Линів",tag:"Кімната підготовки",norack:1,slots:[],items:olItems,
  onDesk:'<i class="baton"></i><i class="scores"></i><i class="dlamp"></i>',
   zone:olZone}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// побудова кімнат
$("#dressings").innerHTML=DRESSINGS.map(d=>`
<section class="room" id="${d.id}" data-title="${d.name}" data-back="backstage">
 <div class="inner dress ${d.cls} vignette"><div class="bg"></div><div class="base"></div><div class="wains"></div><div class="sw l"></div><div class="sw r"></div><div class="crown"></div><i class="lamp l"></i><i class="lamp r"></i>
  <div class="nameplate"><span>${d.name}</span><p>${d.tag}</p></div>
  <div class="scene">
   <div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:0"><div class="mirror"><div class="gl"></div></div><div class="desk"></div>${d.onDesk||""}</div>
   ${d.norack?"":`<div class="rack">${d.colors.map(c=>`<i style="--c:${c}"></i>`).join("")}</div>`}${d.zone||""}
   ${d.items||d.slots.map(s=>`<button class="slot ${s[0]}" data-slot="${s[2]}"><span><b>${s[1]}</b>${s[2]}</span></button>`).join("")}
  </div>
 </div>
</section>`).join("");

// ---- Перспективні сцени ----
function Rm(c){const kT=(c.vy-c.T)/(50-c.L),kB=(c.B-c.vy)/(50-c.L),d=x=>Math.abs(50-x),yT=x=>c.vy-kT*d(x),yB=x=>c.vy+kB*d(x),y=(x,f)=>yB(x)-f*(yB(x)-yT(x));
 return{yT,yB,y,P:(a,b,f0,f1)=>`polygon(${a}% ${y(a,f1)}%,${b}% ${y(b,f1)}%,${b}% ${y(b,f0)}%,${a}% ${y(a,f0)}%)`}}
const add=(p,c,s,h)=>{const e=document.createElement("div");e.className=c;if(s)e.style.cssText=s;if(h)e.innerHTML=h;p.appendChild(e);return e};
const LN=(p,y0,y1,n,pw,col)=>{for(let i=1;i<=n;i++)add(p,"ln",`top:${y0+(y1-y0)*Math.pow(i/n,pw)}%;background:${col}`)};
const GOLD=d=>`linear-gradient(${d}deg,#6b4a14,#f3dc9c 40%,#d9b25f 70%,#8a5e14)`,FLUTE="repeating-linear-gradient(90deg,#f1dca0 0 2px,#b88f3a 2px 4px)";
const C1={L:22,R:78,T:18,B:70,vy:44},C2={L:27,R:73,T:15,B:62,vy:36};
(function(){ // ЗА ЛАШТУНКАМИ
 const S=$("#bsPl"),R=Rm(C1),e0=R.yB(0);
 const fl=add(S,"pl",`clip-path:polygon(0 ${e0}%,22% 70%,78% 70%,100% ${e0}%,100% 100%,0 100%);background:radial-gradient(ellipse at 50% 72%,rgba(255,205,120,.55),transparent 60%),repeating-conic-gradient(from 90deg at 50% 44%,rgba(0,0,0,.32) 0 .5deg,transparent .5deg 2.5deg),linear-gradient(#2e1407,#7a3c18 60%,#9a5222)`);LN(fl,70,100,14,1.7,"rgba(0,0,0,.3)");
 add(S,"pl","clip-path:polygon(25.9% 100%,74.1% 100%,61.2% 70%,38.8% 70%);background:linear-gradient(#f3dc9c,#8a5e14);filter:drop-shadow(0 0 1.2vw rgba(0,0,0,.7))");
 const cp=add(S,"pl","clip-path:polygon(28.3% 100%,71.7% 100%,60.1% 70%,39.9% 70%);background:radial-gradient(circle,rgba(255,150,150,.18) 0 3px,transparent 4px) 0 0/26px 26px,linear-gradient(#4a0812,#8e1424 55%,#a21a2e)");LN(cp,70,100,10,1.7,"rgba(0,0,0,.22)");
 add(S,"pl","clip-path:polygon(0 0,100% 0,100% 100%,0 100%);background:radial-gradient(ellipse 6% 2.4% at 30.3% 72.3%,rgba(255,205,120,.45),transparent),radial-gradient(ellipse 6% 2.4% at 43.4% 72.3%,rgba(255,205,120,.45),transparent),radial-gradient(ellipse 6% 2.4% at 56.5% 72.3%,rgba(255,205,120,.45),transparent),radial-gradient(ellipse 6% 2.4% at 69.7% 72.3%,rgba(255,205,120,.45),transparent);mix-blend-mode:screen");
 const ce=add(S,"pl",`clip-path:polygon(0 ${R.yT(0)}%,100% ${R.yT(0)}%,78% 18%,22% 18%);background:repeating-conic-gradient(from 90deg at 50% 44%,rgba(120,80,20,.4) 0 .5deg,transparent .5deg 4deg),radial-gradient(ellipse at 50% 100%,#fff0c4,#d9bd80 60%,#8a6a30)`);LN(ce,18,0,7,1.6,"rgba(110,70,20,.5)");
 [0,1].forEach(s=>{const m=x=>s?100-x:x,Q=(a,b,f0,f1)=>R.P(m(a),m(b),f0,f1),dir=s?270:90;
  add(S,"pl",`clip-path:${Q(0,22,0,1)};background:radial-gradient(circle,rgba(255,140,140,.14) 0 3px,transparent 4px) 0 0/30px 30px,linear-gradient(${dir}deg,#250308,#7a0f1c)`);
  add(S,"pl",`clip-path:${Q(0,22,0,.3)};background:linear-gradient(${dir}deg,#1e0c04,#5b2c12 92%)`);
  [[.6,4.4],[6,9.4],[11,14],[15.6,17.9],[19.4,21.5]].forEach(([a,b])=>{add(S,"pl",`clip-path:${Q(a,b,.04,.26)};background:#b8872a`);add(S,"pl",`clip-path:${Q(a+.25,b-.25,.055,.245)};background:linear-gradient(${dir}deg,#2a1206,#5e2d12)`)});
  add(S,"pl",`clip-path:${Q(0,22,.3,.325)};background:${GOLD(dir)}`);
  add(S,"pl",`clip-path:${Q(0,22,.93,1)};background:linear-gradient(${dir}deg,#7a5a1c,#f2e2b4)`);
  (s?[[0,1.8],[21.2,22]]:[[2.5,4.8],[9,11],[15.2,16.9],[19.6,21]]).forEach(([a,b])=>add(S,"pl",`clip-path:${Q(a,b,.325,.93)};background:${FLUTE}`));
  if(!s){add(S,"pl",`clip-path:${Q(5,8.8,.4,.86)};background:${GOLD(90)}`);add(S,"pl",`clip-path:${Q(5.3,8.5,.43,.83)};background:linear-gradient(115deg,#2c4252 0 40%,#6f93a8 45%,#2c4252 52%,#0e1a22)`);
  add(S,"pl",`clip-path:${Q(11.2,15,.46,.8)};background:${GOLD(90)}`);add(S,"pl",`clip-path:${Q(11.5,14.7,.49,.77)};background:linear-gradient(#e0a060,#6a3f6a 60%,#1b1840)`)}
  if(!s)[13.1,18.3].forEach(x=>add(S,"gl",`left:${x}%;top:${R.y(x,.6)}%;--s:${1+(22-x)*.12}vw`));
 });
 const D=$("#bsD5"),B=(a,b,f0,f1,bg)=>add(D,"pl",`clip-path:${R.P(a,b,f0,f1)};background:${bg}`);
 B(78.7,98.3,.76,.835,"linear-gradient(90deg,#fff0b0,#c9962f 40%,#8a5e14)");B(78.7,98.3,.835,.845,"rgba(0,0,0,.45)");
 B(78.6,79.4,0,.76,FLUTE);B(97.6,98.4,0,.76,FLUTE);
 B(79.4,97.6,0,.76,"linear-gradient(90deg,#8a5e14,#f3dc9c 30%,#b8872a 70%,#6b4a14)");
 B(80.4,96.6,0,.72,"linear-gradient(90deg,#3a1808,#6e3416 50%,#8a4a1e)");B(88.2,88.8,0,.72,"#1c0a04");
 [[81.7,87.3],[89.7,95.3]].forEach(([a,b])=>[[.07,.31],[.39,.66]].forEach(([f0,f1])=>{B(a-.25,b+.25,f0-.01,f1+.01,"#d9b25f");B(a,b,f0,f1,"linear-gradient(90deg,#4a2210,#7a3d1a)")}));
 B(87.2,87.9,.33,.37,"#f3dc9c");B(88.7,89.4,.33,.37,"#f3dc9c");
 add(D,"gl",`left:88.5%;top:${R.y(88.5,.02)}%;--s:9vw;opacity:.35;transform:translate(-50%,-50%) scaleY(.35)`);
 $("#bsBtn").style.clipPath=R.P(78.7,98.3,0,.845);
})();
(function(){ // ГОЛОВНА СЦЕНА
 const S=$("#stPl"),R=Rm(C2),e0=R.yB(0),FP=`polygon(0 ${e0}%,27% 62%,73% 62%,100% ${e0}%,100% 100%,0 100%)`;
 const ce=add(S,"pl",`clip-path:polygon(0 ${R.yT(0)}%,100% ${R.yT(0)}%,73% 15%,27% 15%);background:radial-gradient(ellipse at 50% 20%,rgba(255,235,190,.8),transparent 55%),conic-gradient(from 0deg at 50% -30%,#e0a070,#6aa3c8,#f3dc9c,#e08a6a,#9bb0d8,#e0a070),#8a4a14`);LN(ce,15,0,6,1.6,"rgba(217,178,95,.8)");
 add(S,"pl",`clip-path:${FP};background:radial-gradient(ellipse at 50% 70%,rgba(255,190,100,.3),transparent 60%),linear-gradient(#1a0505,#3a0710)`);
 add(S,"pl",`clip-path:polygon(47% 62%,53% 62%,60% 100%,40% 100%);background:repeating-linear-gradient(#7a0f1c 0 3%,#5a0b16 3% 6%)`);
 const xs=[25.6,23.4,20.6,17,12.4,6.5,0],T=[[.16,.2],[.37,.41],[.58,.62],[.79,.83]],RC=[[.2,.37],[.41,.58],[.62,.79],[.83,.95]];
 [0,1].forEach(s=>{const m=x=>s?100-x:x,Q=(a,b,f0,f1)=>R.P(m(a),m(b),f0,f1),dir=s?270:90;
  add(S,"pl",`clip-path:${Q(0,27,0,1)};background:linear-gradient(${dir}deg,#2a0409,#7a0f1c 60%,#5a0b16)`);
  add(S,"pl",`clip-path:${Q(0,27,0,.16)};background:linear-gradient(${dir}deg,#1e0c04,#5b2c12)`);
  RC.forEach(([a,b])=>add(S,"pl",`clip-path:${Q(0,27,a,b)};background:linear-gradient(${dir}deg,rgba(0,0,0,.65),rgba(0,0,0,.2))`));
  RC.forEach(([a,b])=>xs.forEach(x=>{const w=.35+(27-x)*.035;add(S,"pl",`clip-path:${Q(x-w,x+w,a,b)};background:${FLUTE}`)}));
  T.forEach(([a,b])=>{add(S,"pl",`clip-path:${Q(0,27,a-.04,a)};background:rgba(0,0,0,.5)`);add(S,"pl",`clip-path:${Q(0,27,a,b)};background:${GOLD(dir)}`);
   xs.forEach((x,i)=>{[x,(x+(xs[i+1]??-3))/2].forEach(bx=>add(S,"bulb",`left:${m(bx)}%;top:${R.y(bx,b)}%;--s:${.4+(27-bx)*.04}vw`))})});
  add(S,"pl",`clip-path:${Q(0,27,.95,1)};background:${GOLD(dir)}`);
 });
 add(S,"pl",`clip-path:${FP};background:radial-gradient(ellipse at 50% 100%,rgba(0,0,0,.0),rgba(0,0,0,.0))`);
 // глибина сцени: куліси-ноги, штанкети, задник-панорама
 // сцена всередині арки
 const I=$("#stIn"),V=(c,bg)=>add(I,"pl",`clip-path:${c};background:${bg}`),VEL="repeating-linear-gradient(90deg,#5a0b16 0 1.2%,#8e1424 1.2% 2.4%)";
 add(I,"pl","background:linear-gradient(#1b1840,#6a3f6a 55%,#e0a060)");
 add(I,"pl","background:radial-gradient(ellipse at 50% 62%,rgba(255,220,150,.75),transparent 55%)");
 V("polygon(30% 72%,32% 60%,33.5% 63%,35% 56%,36.5% 63%,38% 62%,39.5% 50%,40.5% 44%,41.5% 50%,43% 62%,45% 61%,47% 54%,49% 49%,50% 43%,51% 49%,53% 54%,55% 61%,57% 62%,58.5% 52%,59.5% 40%,60.5% 52%,62% 62%,64% 60%,65.5% 57%,67% 63%,68.5% 59%,70% 72%)","linear-gradient(#2a1838,#120a1e)");
 V("polygon(0 100%,24% 72%,76% 72%,100% 100%)","repeating-conic-gradient(from 90deg at 50% 40%,rgba(0,0,0,.3) 0 .6deg,transparent .6deg 3deg),linear-gradient(#5a3216,#b27a3c)");
 V("polygon(0 0,24% 16%,24% 72%,0 100%)",VEL);V("polygon(100% 0,76% 16%,76% 72%,100% 100%)",VEL);
 V("polygon(24% 16%,31% 21%,31% 68%,24% 72%)","#2a0408");V("polygon(76% 16%,69% 21%,69% 68%,76% 72%)","#2a0408");
 V("polygon(0 0,100% 0,76% 16%,24% 16%)","linear-gradient(#2a0408,#5a0b16)");
 [.8,.6,.36].forEach(t=>{const x=24*t,y0=16*t,y1=100-28*t,w=11*(1-t*.55);
  [0,1].forEach(sd=>{const a=sd?100-x-w:x,b=sd?100-x:x+w;
   V(`polygon(${a}% ${y0}%,${b}% ${y0}%,${b}% ${y1}%,${a}% ${y1}%)`,`linear-gradient(${sd?270:90}deg,#12020a,#4a0812 60%,#7a0f1c)`);
   V(`polygon(${sd?a:b-.5}% ${y0}%,${sd?a+.5:b}% ${y0}%,${sd?a+.5:b}% ${y1}%,${sd?a:b-.5}% ${y1}%)`,"rgba(243,220,156,.55)")});
  V(`polygon(${x}% ${y0}%,${100-x}% ${y0}%,${100-x}% ${y0+4.2*(1-t*.5)}%,${x}% ${y0+4.2*(1-t*.5)}%)`,"linear-gradient(#2a0408,#6a0e1c)")});
 [35,50,65].forEach((x,i)=>add(I,"bm",`clip-path:polygon(${x-2}% 0,${x+2}% 0,${x+12}% 85%,${x-12}% 85%);animation-delay:${-i*1.7}s`));
 // авансцена, бар’єр, оркестрова яма
 const F=$("#stFr"),ap=add(F,"pl","clip-path:polygon(27% 62%,73% 62%,77.4% 67%,22.6% 67%);background:linear-gradient(#b27a3c,#6b3d1a)");LN(ap,62,67,3,1,"rgba(0,0,0,.35)");
 add(F,"pl","clip-path:polygon(22.6% 67%,77.4% 67%,78% 69.5%,22% 69.5%);background:linear-gradient(#5a3216,#2a1206);border-top:2px solid #d9b25f");
 add(F,"pl","clip-path:polygon(22% 69.5%,78% 69.5%,80% 75%,20% 75%);background:linear-gradient(#050202,#1c0c06)");
 add(F,"pl","clip-path:polygon(20% 75%,80% 75%,80.3% 76%,19.7% 76%);background:linear-gradient(#f3dc9c,#8a5e14)");
 for(let i=0;i<13;i++)add(F,"bulb",`left:${29+i*3.5}%;top:66.7%;--s:.55vw`);
 for(let i=0;i<9;i++)add(F,"ms",`left:${34+i*4}%;top:${72+(i%2)*1.2}%`);
 // глядацькі крісла
 const sb=$("#seatBtn");sb.style.clipPath=`polygon(14.6% 76%,85.4% 76%,100% ${e0}%,100% 100%,0 100%,0 ${e0}%)`;
 for(let r=0;r<10;r++){const t=r/9,yy=78+Math.pow(t,1.25)*21,w=1.1+t*3,g=w*1.3,a=w*1.6;
  for(let j=0;50+a/2+j*g<105;j++)[1,-1].forEach(sg=>add(sb,"seat",`left:${50+sg*(a/2+j*g)}%;top:${yy}%;--w:${w}vw`))}
})();
function layout(){const s=$("#bsScene"),W=s.offsetWidth,H=s.offsetHeight,R=Rm(C1),f=.9,a=81,b=96,l=$("#bsLbl");
 l.style.left="88.5%";l.style.top=R.y(88.5,f)+"%";
 l.style.setProperty("--sk",Math.atan(((R.y(b,f)-R.y(a,f))/100*H)/((b-a)/100*W))+"rad")}
window.addEventListener("resize",layout);
// ---- Навігація ----
let cur="entrance",hist=[];
const bar=$("#bar");
function go(id,back){
 if(id===cur)return;
 if(!back)hist.push(cur);
 $("#"+cur).classList.remove("on");
 cur=id;const r=$("#"+id);r.classList.add("on");r.scrollTop=0;r.scrollLeft=(r.scrollWidth-r.clientWidth)/2;layout();
 $("#bBack").style.display=id==="entrance"?"none":"";
 $("#bHome").style.display=(id==="entrance"||id==="backstage")?"none":"";
 $("#crumb").textContent=r.dataset.title;
 if(id==="backstage"&&innerWidth<900&&!go.h){go.h=1;toast("Гортайте вбік, щоб побачити всі двері")}
 try{history.replaceState(null,"","#"+id)}catch(e){}
}
function back(){
 if(cur==="entrance")return;
 const prev=hist.pop()||$("#"+cur).dataset.back||"entrance";
 go(prev,true);
}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),3200)}
// ---- Модальне вікно експонатів ----
let exOpener=null;
function openExhibit(id,opener){
 const d=EXHIBITS[id];if(!d)return;exOpener=opener||null;
 $("#exT").textContent=d.title;$("#exD").textContent=d.dates||"";
 $("#exP").innerHTML=d.paras.map(p=>`<p>${p}</p>`).join("");
 $("#exF").innerHTML=d.art?`<div class="exart">${XO[d.art]}</div>`:d.cpos?`<div class="cposter big">${cpInner(CONC.find(c=>c.id===d.cpos))}</div>`:d.poster?`<div class="poster big">${posterInner}</div>`:d.year?`<div class="yrb${d.year.length>4?" long":""}">${d.year}</div>`:`<span class="pic${d.pic?" "+d.pic:""}"><img src="${d.img}" alt="${d.alt||d.title}" onerror="this.remove()"></span>`;
 const x=$("#exhibit");x.classList.add("on");x.setAttribute("aria-hidden","false");$("#exX").focus();
}
function closeExhibit(){$("#exZoom")?.classList.remove("on");const x=$("#exhibit");x.classList.remove("on");x.setAttribute("aria-hidden","true");if(exOpener)exOpener.focus();exOpener=null}
$("#exX").onclick=closeExhibit;
$("#exhibit").onclick=e=>{if(e.target.id==="exhibit")closeExhibit()};
function modal(t,p){$("#mT").textContent=t;$("#mP").textContent=p;$("#modal").classList.add("on");$("#mX").focus()}
document.addEventListener("click",e=>{
const t=e.target.closest("[data-go],[data-locked],[data-soon],[data-seats],[data-slot],[data-ex]");
 if(!t)return;
  if(t.dataset.ex)openExhibit(t.dataset.ex,t);
 else if(t.dataset.go)go(t.dataset.go);
 else if(t.dataset.locked)toast("Приміщення тимчасово недоступне: зачинено на технічне обслуговування.");
 else if(t.dataset.soon==="stage")openEuro(t);
 else if(t.dataset.soon==="map")openMap(t);
 else if(t.dataset.seats)toggleConcert(t);
 else if(t.dataset.slot)toast("Незабаром: "+t.dataset.slot.toLowerCase()+".");
});
$("#bBack").onclick=back;
$("#bHome").onclick=()=>{hist=["entrance"];go("backstage",true)};
$("#mX").onclick=()=>$("#modal").classList.remove("on");
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("on")};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#emap").classList.contains("on"))closeMap();else if($("#euro").classList.contains("on"))closeEuro();else if($("#exhibit").classList.contains("on"))closeExhibit();else if($("#modal").classList.contains("on"))$("#modal").classList.remove("on");else back()}});
// старт із хешу (плоский #id)
const h=location.hash.slice(1);
$("#bBack").style.display="none";$("#bHome").style.display="none";$("#crumb").textContent="Вхідна зала";
if(h&&h!=="entrance"&&$("#"+h)&&$("#"+h).classList.contains("room")){hist=["entrance"];if(!["backstage"].includes(h))hist.push("backstage");go(h)}
// ---- Збільшення зображення при наведенні (модальне вікно експонатів) ----
const exZ=document.createElement("div");exZ.id="exZoom";exZ.setAttribute("aria-hidden","true");document.body.appendChild(exZ);
const exZsel=".pic,.poster,.cposter,.exart";
$("#exF").addEventListener("mouseover",e=>{const t=e.target.closest(exZsel);if(!t||(e.relatedTarget&&t.contains(e.relatedTarget)))return;const im=t.querySelector("img");
 exZ.innerHTML=t.classList.contains("pic")?(im?`<img src="${im.src}" alt="">`:`<div class="${t.className}"></div>`):`<div class="${t.className}">${t.innerHTML}</div>`;exZ.classList.add("on")});
$("#exF").addEventListener("mouseout",e=>{const t=e.target.closest(exZsel);if(t&&!(e.relatedTarget&&t.contains(e.relatedTarget)))exZ.classList.remove("on")});
// ---- Режим «Концертне світло» ----
function toggleConcert(btn){const on=$("#stage").classList.toggle("concert");if(btn)btn.setAttribute("aria-pressed",on);toast(on?"Увімкнено режим концертного освітлення":"Концертне освітлення вимкнено")}
// ---- «Сучасна європейська сцена» ----
const EURO=[
 {n:"DakhaBrakha",g:"Етно-хаос",p:"Glastonbury · Sziget · Roskilde",c:"g1",t:["Гурт, що працює в стилі етно-хаосу, виступав на провідних європейських фестивалях.","Серед них — Glastonbury у Великій Британії, Sziget в Угорщині та Roskilde у Данії."],ch:["Велика Британія","Угорщина","Данія"]},
 {n:"Go_A",g:"Електро-фольк",p:"Євробачення-2021 · Роттердам",c:"g2",t:["Електро-фольк гурт тріумфував із піснею «SHUM» на Євробаченні-2021 у Роттердамі (Нідерланди).","Гурт також здійснив масштабні європейські тури."],ch:["Нідерланди","«SHUM»","2021"]},
 {n:"Kalush Orchestra",g:"Євробачення-2022",p:"Турин · Італія",c:"g3",t:["Перемога на Євробаченні-2022 у Турині (Італія) з піснею «Stefania».","Також — благодійні концерти містами Європи на підтримку України."],ch:["Італія","«Stefania»","2022"]},
 {n:"Океан Ельзи",g:"Українська рок-музика",p:"Лондон · Берлін · Прага · Варшава · Париж",c:"g4",t:["Численні аншлагові концерти на найбільших майданчиках Європи — у Лондоні, Берліні, Празі, Варшаві та Парижі.","Ці виступи популяризують українську рок-музику."],ch:["Лондон","Берлін","Прага","Варшава","Париж"]}
];
let euOp=null;
function openEuro(op){euOp=op||null;const g=$("#euG");
 if(!g.children.length)g.innerHTML=EURO.map((a,i)=>`<button class="eu-c" type="button" data-eu="${i}"><span class="eu-gl ${a.c}"></span><b>${a.n}</b><em>${a.g}</em><small>${a.p}</small></button>`).join("");
 g.querySelectorAll(".eu-c").forEach(b=>b.classList.remove("on"));
 $("#euD").innerHTML='<p class="eu-hint">Оберіть афішу, щоб дізнатися про виступи в Європі.</p>';
 const x=$("#euro");x.classList.add("on");x.setAttribute("aria-hidden","false");$("#euX").focus()}
function showEu(i){const a=EURO[i];$("#euG").querySelectorAll(".eu-c").forEach((b,j)=>b.classList.toggle("on",i===j));
 $("#euD").innerHTML=`<h4>${a.n}</h4>${a.t.map(p=>`<p>${p}</p>`).join("")}<div class="eu-ch">${a.ch.map(c=>`<span>${c}</span>`).join("")}</div>`}
function closeEuro(){const x=$("#euro");x.classList.remove("on");x.setAttribute("aria-hidden","true");if(euOp)euOp.focus();euOp=null}
$("#euG").onclick=e=>{const b=e.target.closest("[data-eu]");if(b)showEu(+b.dataset.eu)};
$("#euX").onclick=$("#euB").onclick=closeEuro;
$("#euro").onclick=e=>{if(e.target.id==="euro")closeEuro()};
// ════════ ЄВРОПЕЙСЬКА КАРТА (оркестрова яма) — ДОДАТИ В КІНЕЦЬ js/app.js ════════
const EM_TAGS=["Навчання","Виступи","Робота","Міжнародне визнання"];
const EM_X=lon=>(lon+6)*16.75,EM_Y=lat=>(59-lat)*25;
const EM_PATH=polys=>polys.map(p=>"M"+p.map(q=>EM_X(q[0]).toFixed(1)+" "+EM_Y(q[1]).toFixed(1)).join("L")+"Z").join("");
// фонові території (не підсвічені) — схематично
const EM_BG=[
 [[-9.5,43],[-8,43.8],[-1.8,43.4],[1.7,42.5],[3.2,42.4],[3.2,41.7],[0.8,41],[-0.3,39.5],[-0.8,37.6],[-2.2,36.7],[-5.4,36.1],[-6.3,36.8],[-7.4,37.2],[-9,37],[-8.9,39.5],[-9.5,41.8]],
 [[2.5,51.1],[4,51.4],[4.7,51.5],[5.7,50.8],[6.1,50.1],[5.8,49.5],[4.2,49.9]],
 [[6.1,46.3],[6.8,45.9],[8.5,46.3],[9.5,46.4],[10.5,46.9],[10.2,47.3],[9.6,47.6],[7.6,47.6],[6.9,47.3]],
 [[-10,51.6],[-6.2,52.2],[-6,53.8],[-5.6,54.5],[-7.5,55.3],[-9.5,54.2],[-10,53]],
 [[5.5,58.7],[8,58.1],[10.5,59.2],[11.2,58.9],[12,57.5],[13,55.4],[14.3,55.5],[16.5,56.7],[16.8,58.5],[18.8,59.8],[17.5,60.8],[17.2,62],[5,62]],
 [[23.5,54.2],[21,55.2],[21,56.5],[24,57.2],[24.3,59.4],[27.5,59.5],[28,62],[36,62],[36,44],[32,45],[28.5,45.5],[26,48],[24.1,50.8],[23.5,52]],
 [[16.9,48.6],[17.1,48],[18.8,47.9],[20.5,48.5],[22.1,48.4],[22.5,49.1],[19,49.4],[18.8,49.5],[17,48.8]],
 [[13.7,46.5],[14.6,46.4],[16.1,46.9],[16.6,46.5],[18.8,45.9],[20.3,46.1],[21.5,46.2],[22.9,47.9],[22.1,48.4],[24,48],[26,48],[28.5,45.5],[28.6,43.5],[27.5,42],[26,41],[23.5,40],[21,39.5],[19.5,41.5],[19,42.5],[16.5,43.5],[14.8,44.9],[13.7,45.6]]
];
// країни, що підсвічені
const EM_CY={
 it:{n:"Італія",cities:["milan","brescia","bologna","turin"],lab:[12.2,43.1],p:[
  [[6.8,45.9],[8.5,46.3],[9.5,46.4],[10.5,46.9],[12.2,47],[13.7,46.5],[13.6,45.7],[12.4,44.9],[12.3,44.2],[13.6,43.5],[14.6,42],[16.2,41.9],[18.5,40.1],[17.1,40.5],[16.5,39.7],[17.1,39],[16,38],[15.7,38],[15.6,40],[14,40.8],[12.4,41.3],[11,42.5],[10.3,43.8],[8.8,44.4],[7.6,43.8],[7,44.2],[6.9,45]],
  [[12.4,38],[15.6,38.3],[15.1,36.7],[12.8,37.6]],[[8.2,41],[9.7,41],[9.6,39.2],[8.5,39]]]},
 fr:{n:"Франція",cities:["paris","clermont"],lab:[2.2,46.6],p:[[[-4.7,48.4],[-1.5,48.7],[-1.3,49.7],[1.6,50.2],[2.5,51],[4.2,49.9],[5.8,49.5],[6.4,49],[8.2,48.9],[7.6,47.6],[6,46.3],[6.8,45.9],[6.9,45],[7,44.2],[6.9,43.6],[4.5,43.4],[3.1,42.5],[1.7,42.5],[-1.8,43.4],[-1.2,44.7],[-1.2,46],[-2.2,47.2],[-4.3,47.8]]]},
 de:{n:"Німеччина",cities:["bayreuth","berlin"],lab:[10.2,51.3],p:[[[6,51.9],[7,53.4],[8.7,53.9],[8.6,54.9],[10,54.6],[11,54],[13.7,54.3],[14.3,53.4],[14.7,52],[15,51],[12.5,50.3],[12.5,49.5],[13.8,48.8],[13,47.5],[10.2,47.3],[9.6,47.6],[7.6,47.6],[8.2,48.9],[6.4,49],[6.1,50.1],[6.2,51]]]},
 at:{n:"Австрія",cities:["vienna"],lab:[13.6,47.55],p:[[[9.6,47.5],[10.5,46.9],[12.2,47],[13.7,46.5],[14.6,46.4],[16.1,46.9],[17.1,48],[16.9,48.6],[15,49],[13.8,48.8],[13,47.5],[10.2,47.3]]]},
 nl:{n:"Нідерланди",cities:["rotterdam"],lab:[5.7,52.9],p:[[[3.4,51.4],[4.2,52.4],[4.8,53.2],[6.9,53.4],[7.2,52.4],[6.8,51.9],[6.1,51],[5.7,50.8],[4.7,51.5]]]},
 gb:{n:"Велика Британія",cities:["london","glastonbury"],lab:[-2.6,53.3],p:[[[-5.7,50],[-3.5,50.3],[-1,50.7],[1.4,51.1],[1.7,52.7],[0.3,53.5],[-0.2,54.5],[-1.5,55.5],[-2,56],[-1.8,57.5],[-3.5,57.7],[-4.2,58.6],[-5.5,58.5],[-5.8,57],[-5.5,56],[-4.8,55],[-3.2,54.9],[-3,53.8],[-4.5,53.3],[-4.2,52.4],[-5.2,51.8],[-3,51.4],[-4.5,50.9]]]},
 pl:{n:"Польща",cities:["warsaw"],lab:[19.6,52.6],p:[[[14.2,53.9],[16.5,54.5],[19.6,54.4],[23.5,54.2],[23.5,52],[24.1,50.8],[22.7,49.1],[19,49.4],[15,50.9],[14.7,52],[14.3,53.4]]]},
 cz:{n:"Чехія",cities:["prague"],lab:[15.5,49.75],p:[[[12.1,50.3],[14.8,51],[16.9,50.4],[18.8,49.5],[17,48.8],[15,49],[13.8,48.8],[12.5,49.5]]]},
 hu:{n:"Угорщина",cities:["sziget"],lab:[19.4,46.9],p:[[[16.1,46.9],[17.1,48],[18.8,47.9],[20.5,48.5],[22.1,48.4],[22.9,47.9],[21.5,46.2],[20.3,46.1],[18.8,45.9],[16.6,46.5]]]},
 dk:{n:"Данія",cities:["roskilde"],lab:[9.2,56.6],p:[[[8.1,55.5],[8.2,57],[10.5,57.7],[10,56],[10.9,55],[9.8,54.9],[9.3,54.8]],[[11,55.6],[12.5,56.1],[12.6,55.4],[11.6,55.1]]]}
};
const EM_CT={
 milan:{n:"Мілан",cy:"it",lon:9.19,lat:45.46,dx:-7,dy:-8,a:"end"},
 brescia:{n:"Брешія",cy:"it",lon:10.22,lat:45.54,dx:7,dy:-8,a:"start"},
 bologna:{n:"Болонья",cy:"it",lon:11.34,lat:44.49,dx:8,dy:4,a:"start"},
 turin:{n:"Турин",cy:"it",lon:7.69,lat:45.07,dx:-8,dy:4,a:"end"},
 paris:{n:"Париж",cy:"fr",lon:2.35,lat:48.86,dx:-8,dy:-6,a:"end"},
 clermont:{n:"Клермон-Ферран",cy:"fr",lon:3.08,lat:45.78,dx:-8,dy:4,a:"end"},
 bayreuth:{n:"Байройт",cy:"de",lon:11.58,lat:49.94,dx:8,dy:4,a:"start"},
 berlin:{n:"Берлін",cy:"de",lon:13.4,lat:52.52,dx:8,dy:-6,a:"start"},
 vienna:{n:"Відень",cy:"at",lon:16.37,lat:48.21,dx:8,dy:4,a:"start"},
 rotterdam:{n:"Роттердам",cy:"nl",lon:4.48,lat:51.92,dx:-8,dy:-4,a:"end"},
 london:{n:"Лондон",cy:"gb",lon:-0.13,lat:51.51,dx:8,dy:-6,a:"start"},
 glastonbury:{n:"Glastonbury",cy:"gb",lon:-2.71,lat:51.15,dx:-8,dy:5,a:"end"},
 warsaw:{n:"Варшава",cy:"pl",lon:21.01,lat:52.23,dx:8,dy:4,a:"start"},
 prague:{n:"Прага",cy:"cz",lon:14.42,lat:50.08,dx:-8,dy:-6,a:"end"},
 sziget:{n:"Sziget (Будапешт)",cy:"hu",lon:19.04,lat:47.5,dx:8,dy:4,a:"start"},
 roskilde:{n:"Roskilde",cy:"dk",lon:12.08,lat:55.65,dx:8,dy:-6,a:"start"}
};
const EM_E=[
 {c:"milan",w:"Соломія Крушельницька",t:0,x:"Удосконалювала вокальну майстерність у Мілані."},
 {c:"brescia",w:"Соломія Крушельницька",t:1,x:"Тріумф у театрі Grande (1904, опера «Мадам Баттерфляй»): вистава допомогла опері здобути успіх і визнання."},
 {c:"bologna",w:"Оксана Линів",t:2,x:"Музична директорка Teatro Comunale di Bologna (2022–2025) — перша жінка на цій посаді в історії театру."},
 {c:"turin",w:"Kalush Orchestra",t:3,x:"Перемога на Євробаченні-2022 з піснею «Stefania»."},
 {c:"clermont",w:"Василь Сліпак",t:3,x:"Гран-прі міжнародного конкурсу в Клермон-Феррані (1994)."},
 {c:"paris",w:"Василь Сліпак",t:2,x:"Багаторічна робота солістом Паризької національної опери (з 1997 року)."},
 {c:"bayreuth",w:"Оксана Линів",t:1,x:"Перша жінка-диригентка за 145-річну історію Байройтського фестивалю (2021, «Летючий голландець»)."},
 {c:"berlin",w:"Океан Ельзи",t:1,x:"Масштабні концертні виступи у Берліні."},
 {c:"vienna",w:"Соломія Крушельницька",t:0,x:"Удосконалення вокальної майстерності у Відні."},
 {c:"vienna",w:"Соломія Крушельницька",t:1,x:"Виступи на оперній сцені."},
 {c:"rotterdam",w:"Go_A",t:1,x:"Тріумфальний виступ із піснею «SHUM» на Євробаченні-2021."},
 {c:"glastonbury",w:"DakhaBrakha",t:1,x:"Виступ на всесвітньо відомому фестивалі Glastonbury."},
 {c:"london",w:"Океан Ельзи",t:1,x:"Аншлагові концерти в Лондоні."},
 {c:"sziget",w:"DakhaBrakha",t:1,x:"Виступ на європейському фестивалі Sziget."},
 {c:"roskilde",w:"DakhaBrakha",t:1,x:"Виступ на європейському фестивалі Roskilde."},
 {c:"warsaw",w:"Океан Ельзи",t:1,x:"Аншлагові концерти у Варшаві."},
 {c:"prague",w:"Океан Ельзи",t:1,x:"Аншлагові концерти у Празі."}
];
let emOp=null,emSel=[null,null];
function emBuild(){
 let g="";for(let lo=-5;lo<=25;lo+=5)g+=`M${EM_X(lo)} 0V550`;for(let la=40;la<=58;la+=3)g+=`M0 ${EM_Y(la)}H540`;
 const cy=Object.entries(EM_CY);
 $("#emM").innerHTML=`<svg viewBox="0 0 540 550" role="group" aria-label="Схематична мапа Європи"><defs><clipPath id="emClip"><rect width="540" height="550" rx="6"/></clipPath><radialGradient id="emSea" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2a0c12"/><stop offset="1" stop-color="#0b0305"/></radialGradient></defs>
 <g clip-path="url(#emClip)"><rect width="540" height="550" fill="url(#emSea)"/><path class="em-grid" d="${g}"/>
 <path class="em-bg" d="${EM_PATH(EM_BG)}"/>
 ${cy.map(([k,c])=>`<path class="em-cy" data-cy="${k}" tabindex="0" role="button" aria-label="${c.n}" d="${EM_PATH(c.p)}"><title>${c.n}</title></path>`).join("")}
 ${cy.map(([k,c])=>`<text class="em-l" x="${EM_X(c.lab[0])}" y="${EM_Y(c.lab[1])}">${c.n}</text>`).join("")}
 ${Object.entries(EM_CT).map(([k,c])=>`<g class="em-ct" data-ct="${k}" tabindex="0" role="button" aria-label="${c.n}" transform="translate(${EM_X(c.lon).toFixed(1)} ${EM_Y(c.lat).toFixed(1)})"><circle class="hit" r="10"/><circle class="pu" r="4"/><circle class="dt" r="3.3"/><text class="cl" x="${c.dx}" y="${c.dy}" text-anchor="${c.a}">${c.n}</text></g>`).join("")}
 </g></svg>`;
 $("#emCC").innerHTML=cy.map(([k,c])=>`<button type="button" data-cy="${k}">${c.n}</button>`).join("");
}
function emHint(){return '<p class="em-hint">Оберіть країну чи місто на мапі — тут з’являться виступи, навчання, робота та міжнародне визнання українських митців.</p><ul class="em-lg">'+EM_TAGS.map((t,i)=>`<li class="t${i}">${t}</li>`).join("")+'</ul>'}
function emSelect(cy,ct){
 emSel=[cy,ct];const c=EM_CY[cy];
 $$("#emap .em-cy,#emap #emCC button").forEach(e=>e.classList.toggle("on",e.dataset.cy===cy));
 $$("#emap .em-ct").forEach(e=>e.classList.toggle("on",e.dataset.ct===ct));
 const list=EM_E.filter(e=>ct?e.c===ct:EM_CT[e.c].cy===cy);
 const chips=c.cities.map(k=>`<button type="button" class="${k===ct?"on":""}" data-ct="${k}">${EM_CT[k].n}</button>`).join("");
 const groups=EM_TAGS.map((t,i)=>{const it=list.filter(e=>e.t===i);return it.length?`<section class="em-g t${i}"><h5>${t}</h5>${it.map(e=>`<div class="em-i"><b>${e.w}</b>${ct?"":`<span>${EM_CT[e.c].n}</span>`}<p>${e.x}</p></div>`).join("")}</section>`:""}).join("");
 $("#emD").innerHTML=`<h4>${ct?EM_CT[ct].n:c.n}</h4><div class="em-ch">${ct?`<button type="button" data-cy="${cy}">← ${c.n}</button>`:""}${chips}</div>${groups}`;
 $("#emD").scrollTop=0}
function openMap(op){emOp=op||null;if(!$("#emM").firstChild)emBuild();emSel=[null,null];
 $$("#emap .on").forEach(e=>e.classList.remove("on"));$("#emD").innerHTML=emHint();
 const x=$("#emap");x.classList.add("on");x.setAttribute("aria-hidden","false");$("#emX").focus()}
function closeMap(){const x=$("#emap");x.classList.remove("on");x.setAttribute("aria-hidden","true");if(emOp)emOp.focus();emOp=null}
$("#emap").addEventListener("click",e=>{
 if(e.target.id==="emap"){closeMap();return}
 const c=e.target.closest("[data-ct]");if(c){emSelect(EM_CT[c.dataset.ct].cy,c.dataset.ct);return}
 const k=e.target.closest("[data-cy]");if(k)emSelect(k.dataset.cy,null)});
$("#emM").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest("[data-ct],[data-cy]")){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
$("#emX").onclick=$("#emB").onclick=closeMap;
// ════════ МУЗЕЙНІ ЗАЛИ — ДОДАТИ В КІНЕЦЬ js/app.js ════════
// ---- Експонати Зали класичної музики (спільне вікно #exhibit) ----
Object.assign(EXHIBITS,{
 "hl-monastyrska":{title:"Людмила Монастирська",dates:"Оперний голос України",img:"images/monastyrska.png",alt:"Портрет Людмили Монастирської",
  paras:["Українська сопрано, яка виступала на сценах La Scala в Мілані, Royal Opera House у Лондоні, Віденської державної опери та Паризької опери.","Серед її відомих партій — Аїда, Тоска та леді Макбет."]},
 "hl-shtonda":{title:"Тарас Штонда",dates:"Український бас на європейських сценах",img:"images/shtonda.png",alt:"Портрет Тараса Штонди",
  paras:["Оперний співак, який виступав у Королівському оперному театрі Лондона, Баварській державній опері, Опері Ліона та інших відомих театрах Європи."]},
 "hl-pivnenko":{title:"Богдана Півненко",dates:"Майстерність української скрипки",img:"images/pivnenko.png",alt:"Портрет Богдани Півненко",
  paras:["Українська скрипалька, яка представляла українську музику на концертах у Парижі, Брюсселі, Барселоні, а також на європейських музичних фестивалях."]}
});
// ---- Двері-портали (розмітка .bigdoor, як у вхідній залі) ----
// ---- Арки-портали (замість .bigdoor) ----
const HL_ARCH='<i class="ar-fan"></i><i class="ar-pl l"></i><i class="ar-pl r"></i><span class="ar-fr"><i class="ar-gl"></i><i class="ar-cu l"></i><i class="ar-cu r"></i><i class="ar-th"></i></span>';
const HL_PORTALS=[["data-go=\"hall-classic\"","Зала класичної музики"],["data-go=\"hall-ethno\"","Зала етно та фольклору"],["data-go=\"hall-comp\"","Зала композиторів"]];
// ---- Атрибути-прикраси поряд з рамами ----
const HL_VIOLIN='<svg viewBox="0 0 60 140" width="62" height="144" aria-hidden="true"><defs><linearGradient id="hlv" x1="0" x2="1"><stop offset="0" stop-color="#5a2a0c"/><stop offset=".5" stop-color="#c47a2e"/><stop offset="1" stop-color="#4a2008"/></linearGradient></defs><rect x="27" y="14" width="6" height="52" fill="#1c0c04"/><circle cx="30" cy="9" r="6" fill="url(#hlv)" stroke="#2a1206"/><path d="M30 62C47 60 53 73 45 83C55 91 53 113 30 116C7 113 5 91 15 83C7 73 13 60 30 62Z" fill="url(#hlv)" stroke="#2a1206" stroke-width="1.5"/><path d="M22 84c-2 6-2 12 1 17M38 84c2 6 2 12-1 17" stroke="#1c0c04" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="24" y="103" width="12" height="2.5" fill="#e8c46a"/><path d="M28 14V104M32 14V104" stroke="#e8d8b0" stroke-width=".6"/><path d="M9 132L54 22" stroke="#d9b25f" stroke-width="1.6"/></svg>';
const HL_ATTR={
 poster:'<span class="at"><span class="at-poster"></span><em>Оперна афіша</em></span>',
 prog:'<span class="at"><span class="at-prog"></span><em>Театральна програмка</em></span>',
 violin:'<span class="at"><span class="at-vio">'+HL_VIOLIN+'</span><em>Скрипка</em></span>'};
const HL_EXH=[["hl-monastyrska","images/monastyrska.png","Людмила Монастирська","Оперний голос України","poster"],["hl-shtonda","images/shtonda.png","Тарас Штонда","Український бас","prog"],["hl-pivnenko","images/pivnenko.png","Богдана Півненко","Українська скрипка","violin"]];
const hlRoom=(id,title,back,sub,inner,cls)=>`
<section class="room" id="${id}" data-title="${title}" data-back="${back}">
 <div class="inner dress hall ${cls||""} vignette"><div class="bg"></div><div class="base"></div><div class="wains"></div><div class="sw l"></div><div class="sw r"></div><div class="crown"></div><i class="lamp l"></i><i class="lamp r"></i>
  <div class="nameplate"><span>${title}</span><p>${sub}</p></div>${inner}
 </div>
</section>`;
$("#museum").innerHTML=
 hlRoom("halls","Виставкові зали театру-музею","backstage","Оберіть залу",
  '<div class="chand"></div><div class="gdoors">'+HL_PORTALS.map(p=>`<div class="gd"><button class="arch" type="button" ${p[0]} aria-label="${p[1]}">${HL_ARCH}</button><div class="gplq">${p[1]}</div></div>`).join("")+'</div>',"gal")
 +hlRoom("hall-classic","Зала класичної музики","halls","Виставкові зали театру-музею",
  '<p class="hl-intro">Українські виконавці підкорюють європейські оперні та концертні сцени. Їхній талант, майстерність і відданість музиці представляють українську класичну школу у світі.</p><div class="scene hx">'
  +HL_EXH.map(e=>`<button class="xh" type="button" data-ex="${e[0]}" aria-label="${e[2]} — відкрити довідку"><span class="xr"><span class="bfr"><i class="cr"></i><i class="c c1"></i><i class="c c2"></i><i class="c c3"></i><i class="c c4"></i><span class="pic"><img src="${e[1]}" alt="Портрет: ${e[2]}" onerror="this.remove()"></span></span>${HL_ATTR[e[4]]}</span><span class="xn">${e[2]}<small>${e[3]}</small></span></button>`).join("")+'</div>');
// ---- Зала етно та фольклору і Зала композиторів ----
const KY=(()=>{let w="",b="";for(let i=0;i<14;i++)w+=`<rect x="${10+i*13}" y="58" width="12" height="38" rx="1.5" fill="#f3e6bf" stroke="#3a2412"/>`;[0,1,3,4,5,7,8,10,11].forEach(i=>b+=`<rect x="${10+i*13+8.5}" y="58" width="8" height="23" rx="1" fill="#1a0c06"/>`);return w+b})();
const XO={
 mask:'<svg viewBox="0 0 120 150"><path d="M60 6C95 6 108 40 100 80C94 112 78 142 60 144C42 142 26 112 20 80C12 40 25 6 60 6Z" fill="#efdcaa" stroke="#b8872a" stroke-width="3"/><path d="M60 6C95 6 108 40 100 80C94 112 78 142 60 144" fill="none" stroke="rgba(120,70,20,.35)" stroke-width="8"/><path d="M60 21l7 9-7 9-7-9z" fill="#a8142a" stroke="#4a0812"/><path d="M33 60Q46 50 58 62Q46 70 33 60ZM87 60Q74 50 62 62Q74 70 87 60Z" fill="#1c0c04"/><path d="M30 52Q44 42 56 52M90 52Q76 42 64 52" stroke="#1c0c04" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="36" cy="86" r="9" fill="#e0707a" opacity=".75"/><circle cx="84" cy="86" r="9" fill="#e0707a" opacity=".75"/><path d="M60 62V92" stroke="#7a4a1c" stroke-width="2"/><path d="M44 104Q60 120 76 104Q60 110 44 104Z" fill="#a8142a" stroke="#4a0812" stroke-width="1.5"/><circle cx="18" cy="84" r="3.5" fill="#d9b25f"/><circle cx="102" cy="84" r="3.5" fill="#d9b25f"/></svg>',
 synth:`<svg viewBox="0 0 200 110"><rect x="2" y="6" width="196" height="98" rx="5" fill="#1c0c04" stroke="#d9b25f" stroke-width="2.5"/><rect x="12" y="14" width="42" height="26" rx="2" fill="#0c2a30" stroke="#d9b25f"/><path d="M16 28l5-8 5 14 5-18 5 16 5-8 5 6" stroke="#4fe0d0" fill="none" stroke-width="1.6"/>${[80,106,132,158].map(x=>`<circle cx="${x}" cy="27" r="7" fill="#e8c46a" stroke="#4a2e0a"/><path d="M${x} 27V21" stroke="#4a2e0a" stroke-width="1.6"/><rect x="${x-6}" y="40" width="12" height="3" fill="#a8142a"/>`).join("")}${KY}</svg>`,
 bandura:`<svg viewBox="0 0 110 160"><path d="M55 64C92 60 102 98 90 122C80 144 30 144 20 122C8 98 18 60 55 64Z" fill="#9a5a24" stroke="#4a2008" stroke-width="2.5"/><path d="M55 70C84 68 94 98 84 118" fill="none" stroke="rgba(255,220,150,.35)" stroke-width="5"/><ellipse cx="55" cy="108" rx="9" ry="13" fill="#1c0c04" stroke="#d9b25f" stroke-width="1.5"/><path d="M48 66L52 8L62 10L60 66Z" fill="#6a3a14" stroke="#2a1206" stroke-width="2"/><circle cx="56" cy="8" r="6" fill="#c47a2e" stroke="#2a1206"/>${[0,1,2,3,4,5].map(i=>`<path d="M${50+i*2} 12L${30+i*10} 128" stroke="#f0e2b8" stroke-width=".9"/>`).join("")}<g fill="#e8c46a"><circle cx="46" cy="22" r="2.2"/><circle cx="46" cy="32" r="2.2"/><circle cx="66" cy="26" r="2.2"/><circle cx="66" cy="36" r="2.2"/></g></svg>`,
 score:`<svg viewBox="0 0 140 160"><g transform="rotate(-4 70 80)"><path d="M16 10H120L128 20V150H16Z" fill="#eadbb4" stroke="#8a6a30" stroke-width="2"/><path d="M120 10V20H128Z" fill="#c9b27c"/>${[0,1,2,3].map(r=>{const y=26+r*30;return [0,1,2,3,4].map(i=>`<path d="M24 ${y+i*3.5}H120" stroke="#5a3a1c" stroke-width=".6"/>`).join("")+[0,1,2,3,4,5].map(n=>`<ellipse cx="${32+n*15}" cy="${y+((n*5+r*2)%5)*3}" rx="2.6" ry="2" fill="#2a1206"/>`).join("")}).join("")}<circle cx="104" cy="138" r="9" fill="#8e1424" stroke="#4a0812"/></g></svg>`,
 harpsi:`<svg viewBox="0 0 210 130"><path d="M24 50L150 10Q176 6 196 24L190 50Z" fill="#7a3a16" stroke="#d9b25f" stroke-width="2"/><path d="M40 46L150 17Q170 14 184 28" fill="none" stroke="rgba(255,220,150,.4)" stroke-width="2"/><rect x="8" y="50" width="196" height="16" rx="3" fill="#3a1608" stroke="#d9b25f" stroke-width="2"/><rect x="14" y="52" width="78" height="12" fill="#f3e6bf" stroke="#2a1206" stroke-width=".8"/>${Array.from({length:12},(_,i)=>`<path d="M${20.5+i*6.5} 52V64" stroke="#2a1206" stroke-width=".7"/>`).join("")}<rect x="8" y="66" width="196" height="8" fill="#5a2a10" stroke="#d9b25f" stroke-width="1.5"/>${[22,102,188].map(x=>`<path d="M${x} 74h5l4 50h-6z" fill="#4a2008" stroke="#d9b25f" stroke-width="1.2"/>`).join("")}</svg>`,
 scroll:`<svg viewBox="0 0 170 130"><ellipse cx="22" cy="65" rx="10" ry="46" fill="#d6c08a" stroke="#8a6a30" stroke-width="2"/><ellipse cx="148" cy="65" rx="10" ry="46" fill="#d6c08a" stroke="#8a6a30" stroke-width="2"/><rect x="22" y="22" width="126" height="86" fill="#eadbb4" stroke="#8a6a30" stroke-width="2"/>${[0,1,2].map(r=>{const y=36+r*24;return [0,1,2,3,4].map(i=>`<path d="M32 ${y+i*3.4}H138" stroke="#5a3a1c" stroke-width=".7"/>`).join("")+[0,1,2,3,4,5,6].map(n=>{const yy=y+((n*3+r)%5)*3.4;return `<ellipse cx="${40+n*14}" cy="${yy}" rx="2.6" ry="2" fill="#2a1206"/><path d="M${42.4+n*14} ${yy}v-9" stroke="#2a1206" stroke-width=".8"/>`}).join("")}).join("")}</svg>`};
Object.assign(EXHIBITS,{
 "et-dakha":{title:"DakhaBrakha",dates:"Український «етнохаос»",img:"images/dakhabrakha.png",alt:"Портрет: DakhaBrakha",paras:["Музичний квартет із Києва, створений у 2004 році при Центрі сучасного мистецтва «ДАХ».","Поєднує український фольклор із театральністю та музичними ритмами різних культур.","Гурт виступав на міжнародних фестивалях у багатьох країнах Європи."]},
 "et-goa":{title:"Go_A",dates:"Фольклор в електронному звучанні",img:"images/goa.png",alt:"Портрет: Go_A",paras:["Гурт поєднав народний вокал з електронною музикою.","У 2021 році представляв Україну на Євробаченні з піснею «SHUM» і посів п’яте місце у фіналі."]},
 "et-onuka":{title:"ONUKA",dates:"Інструменти та електроніка",img:"images/onuka.png",alt:"Портрет: ONUKA",paras:["Музичний проєкт, що поєднує електронне звучання з українськими інструментами, зокрема бандурою та сопілкою.","У 2025 році гурт був представлений на фестивалі Pohoda у Словаччині."]},
 "cp-berez":{title:"Максим Березовський",dates:"Український класик у Болоньї",img:"images/berezovsky.png",alt:"Портрет: Максим Березовський",paras:["Композитор XVIII століття, який навчався в Італії у відомого педагога Джованні Баттісти Мартіні.","У 1771 році отримав звання maestro di musica та став членом Болонської філармонічної академії."]},
 "cp-bortn":{title:"Дмитро Бортнянський",dates:"Композитор європейських оперних сцен",img:"images/bortniansky.png",alt:"Портрет: Дмитро Бортнянський",paras:["Композитор і диригент, який навчався в Італії.","Там створив кілька опер на італійські лібрето, серед яких «Креонт» і «Алкід», поставлені у Венеції, та «Квінт Фабій», представлений у Модені."]},
 "cp-lys":{title:"Микола Лисенко",dates:"Основоположник української національної музичної школи",img:"images/lysenko.png",alt:"Портрет: Микола Лисенко",paras:["Композитор, піаніст і дослідник фольклору. У 1867–1869 роках навчався в Лейпцизькій консерваторії.","У своїй творчості використовував українські народні мелодії, створив опери «Наталка Полтавка» та «Тарас Бульба»."]}
});
const XPI={"et-dakha":["images/dakhabrakha.png","Театральна маска"],"et-goa":["images/goa.png","Синтезатор"],"et-onuka":["images/onuka.png","Бандура"],"cp-berez":["images/berezovsky.png","Старовинна партитура"],"cp-bortn":["images/bortniansky.png","Клавесин"],"cp-lys":["images/lysenko.png","Рукопис із нотами"]};
const XP=(id,art,name,sub)=>`<button class="xh xp" type="button" data-ex="${id}" aria-label="${name} — відкрити довідку"><span class="xr"><span class="bfr"><i class="cr"></i><i class="c c1"></i><i class="c c2"></i><i class="c c3"></i><i class="c c4"></i><span class="pic"><img src="${XPI[id][0]}" alt="Портрет: ${name}" onerror="this.remove()"></span></span><span class="at"><span class="at-mini">${XO[art]}</span><em>${XPI[id][1]}</em></span></span><span class="ped"><i class="pt"></i><i class="pb"></i><i class="pf"></i></span><span class="xn">${name}<small>${sub}</small></span></button>`;
$("#museum").insertAdjacentHTML("beforeend",
 hlRoom("hall-ethno","Зала етно та фольклору","halls","Виставкові зали театру-музею",'<p class="hl-intro">Український фольклор не залишається лише частиною минулого. Народні пісні, традиційні інструменти та самобутнє звучання отримують нове життя, поєднуючись із сучасною музикою й підкорюючи міжнародні сцени.</p><div class="scene hx hp">'+XP("et-dakha","mask","DakhaBrakha","Український «етнохаос»")+XP("et-goa","synth","Go_A","Фольклор в електронному звучанні")+XP("et-onuka","bandura","ONUKA","Інструменти та електроніка")+'</div>')
+hlRoom("hall-comp","Зала композиторів","halls","Виставкові зали театру-музею",'<p class="hl-intro">Українські композитори залишили вагомий слід у європейській музичній культурі. Вони навчалися за кордоном, створювали опери, хорові та інструментальні твори, поєднуючи європейські музичні традиції з українською самобутністю.</p><div class="scene hx hp">'+XP("cp-berez","score","Максим Березовський","Український класик у Болоньї")+XP("cp-bortn","harpsi","Дмитро Бортнянський","Європейські оперні сцени")+XP("cp-lys","scroll","Микола Лисенко","Українська національна школа")+'</div>'));
// сповіщення для зал, що готуються
document.addEventListener("click",e=>{const t=e.target.closest("[data-toast]");if(t)toast(t.dataset.toast)});