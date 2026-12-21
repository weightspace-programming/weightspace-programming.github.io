'use strict';
const files = {
  "first": "highlights/first.jpg?v=fcae136aa",
  "comparison": "highlights/comparison.jpg?v=6b6f9e89b",
  "porcelain": "highlights/neus-60.mp4?v=01e5054ea",
  "plain": "highlights/plain.jpg?v=3e595bdc9",
  "handles": "highlights/handles.jpg?v=8cc504c13",
  "g1": "highlights/g1-backflip.mp4?v=d2aae1efa",
  "g1Start": "highlights/g1-start.jpg?v=cecc57ace",
  "g1Flip": "highlights/g1-flip.jpg?v=557e55044",
  "glass": "highlights/depth-edit.mp4?v=9e4077130",
  "depthStart": "highlights/depth-start.jpg?v=9a12aec6c",
  "depthInput": "highlights/depth-input.jpg",
  "turn": "highlights/turn.jpg?v=cbf0e34f1",
  "curb": "highlights/curb.mp4?v=9efd3690a",
  "lens": "highlights/lens.jpg"
};
const playlist = [
  {
    "id": "curb",
    "slot": 2,
    "ready": true,
    "name": "VGGT",
    "thumb": "comparison",
    "poster": "first",
    "title": {
      "zh": "让 VGGT 用鱼眼图像重建三维场景",
      "en": "Extending VGGT to fisheye cameras"
    },
    "breaks": [
      3,
      4
    ],
    "stages": {
      "zh": [
        "仅支持针孔相机",
        "编辑网络权重",
        "同时支持针孔与鱼眼相机"
      ],
      "en": [
        "Pinhole cameras only",
        "Editing weights",
        "Pinhole and fisheye cameras"
      ]
    }
  },
  {
    "id": "porcelain",
    "slot": 3,
    "ready": true,
    "name": "NeuS",
    "thumb": "handles",
    "poster": "plain",
    "title": {
      "zh": "编辑神经几何表征，改变物体形状",
      "en": "Editing Neural Geometric Representations to Reshape Objects"
    },
    "breaks": [
      4,
      8,
      12
    ],
    "stages": {
      "zh": [
        "原始形状",
        "第一次编辑",
        "第二次编辑",
        "第三次编辑"
      ],
      "en": [
        "Initial shape",
        "First edit",
        "Second edit",
        "Third edit"
      ]
    }
  },
  {
    "id": "g1",
    "slot": 4,
    "ready": true,
    "name": "Unitree G1",
    "thumb": "g1Flip",
    "poster": "g1Start",
    "title": {
      "zh": "编辑行走策略，让人形机器人完成后空翻",
      "en": "Editing a walking policy to enable a backflip"
    },
    "breaks": [2.5, 3.6, 8.1],
    "stages": {
      "zh": ["原始行走策略", "编辑网络权重", "后空翻", "恢复行走"],
      "en": ["Walking policy", "Editing weights", "Backflip", "Walking again"]
    }
  },
  {
    "id": "glass",
    "slot": 5,
    "ready": true,
    "name": "LingBot-Depth",
    "thumb": "turn",
    "poster": "depthStart",
    "title": {
      "zh": "修正玻璃和镜面的深度估计",
      "en": "Correcting depth estimates for glass and mirrors"
    },
    "breaks": [
      3,
      4
    ],
    "stages": {
      "zh": [
        "玻璃表面深度有误",
        "编辑网络权重",
        "玻璃表面深度更准确"
      ],
      "en": [
        "Window depth error",
        "Editing weights",
        "More accurate window depth"
      ]
    }
  }
];
const $=s=>document.querySelector(s);
const directory = document.getElementById('directory');
const entryList = directory.querySelector('.entries');

function textNode(tag, content, className) {
  const element = document.createElement(tag);
  element.textContent = content;
  if (className) element.className = className;
  return element;
}
function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}
function comparisonTable(rows) {
  const table = document.createElement('table');
  table.className = 'exp-metrics';
  const head = table.createTHead();
  const body = table.createTBody();
  rows.forEach((values,i) => {
    const row = (i ? body : head).insertRow();
    values.forEach((value,j) => {
      const cell = textNode(i && j ? 'td' : 'th', value);
      if (!i || !j) cell.scope = i ? 'row' : 'col';
      row.append(cell);
    });
  });
  return table;
}
function setEmphasis(element, text, highlightValues = false) {
  element.replaceChildren();
  text.split('**').forEach((part, index) => {
    if (index % 2 === 0) element.append(part);
    else element.append(textNode('strong', part, highlightValues && part.length <= 15 ? 'value' : ''));
  });
}
function findings(story, language) {
  const list = document.createElement('ol');
  list.className = 'exp-findings';
  list.lang = language === 'zh' ? 'zh-CN' : 'en';
  list.setAttribute('aria-label', language === 'zh' ? '实验结果' : 'Results');
  story[language].results.forEach(({title, text, summary}, index) => {
    const row = document.createElement('li');
    const heading = document.createElement('h4');
    if (story[language].results.length > 1) {
      const number = textNode('span',String(index+1).padStart(2,'0'),'exp-number');
      number.setAttribute('aria-hidden','true');
      heading.append(number);
    }
    heading.append(textNode('span',title));
    row.append(heading);
    if (text) row.append(textNode('div',text,'exp-context'));
    const paragraph = document.createElement('p');
    setEmphasis(paragraph, summary, true);
    row.append(paragraph);
    if (story[language].metrics && index === 0) row.append(comparisonTable(story[language].metrics));
    list.append(row);
  });
  return list;
}
const taskKinds = {
  editing: {zh: '规则编辑', en: 'Rule Editing'},
  compression: {zh: '权重压缩', en: 'Weight Compression'}
};
function renderExperiments() {
  const template = document.getElementById('film-template');
  for (const panel of document.querySelectorAll('.exp-panel')) {
    const field = panel.id.slice('exp-panel-'.length);
    const tab = document.getElementById('exp-tab-'+field);
    const group = document.createElement('section');
    const heading = document.createElement('h3');
    Object.assign(heading.dataset,tab.dataset);
    group.append(heading);
    for (const story of stories.filter(s => s.field === field)) {
      const card = template.content.firstElementChild.cloneNode(true);
      const film = card.querySelector('.film');
      const title = card.querySelector('h3');
      card.id = 'exp-' + story.id;
      card.dataset.kind = story.kind;
      title.id = 'exp-title-' + story.id;
      card.setAttribute('aria-labelledby',title.id);
      film.dataset.film = story.id;
      card.querySelector('.exp-model').textContent = story.model;
      Object.assign(card.querySelector('.exp-kind').dataset, taskKinds[story.kind]);
      card.querySelector('.duration').textContent = formatTime(story.seconds);
      const direct = '#demo/' + story.id;
      card.querySelector('.copy-link').href = direct;
      const link = document.createElement('a');
      link.href = direct;
      link.append(textNode('small',story.model));
      const brief = document.createElement('span');
      link.append(brief);
      group.append(link);
      for (const language of ['en','zh']) {
        title.dataset[language] = brief.dataset[language] = story[language].title;
        card.querySelector('.exp-task p').dataset[language] = story[language].description;
        card.append(findings(story,language));
      }
      panel.append(card);
    }
    entryList.append(group);
  }
}
renderExperiments();
function updateLanguageLinks() {
  for (const link of document.querySelectorAll('a.copy-link')) {
    link.href = location.pathname + location.search + link.hash;
  }
  document.querySelector('.language').setAttribute('aria-label',lang === 'zh' ? 'Switch to English' : '切换至中文');
  document.querySelector('.nju').alt = lang === 'zh' ? '南京大学' : 'Nanjing University';
}
document.getElementById('index-button').addEventListener('click', () => directory.showModal());
directory.querySelector('button').addEventListener('click', () => directory.close());
directory.addEventListener('click',event=>{
  if(event.target === directory) {
    const r=directory.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) directory.close();
  }
});

const thumbs=[];
// A domain can contain either or both of these independent experiment groups.
function groupExperiments(panel) {
  const field = panel.id.slice('exp-panel-'.length);
  const cards = Array.from(panel.querySelectorAll('article'));
  const kinds = [...new Set(cards.map(card => card.dataset.kind))];
  for (const kind of kinds) {
    const members = cards.filter(a => a.dataset.kind === kind);
    const group = document.createElement('section');
    group.id = 'demos/' + field + '/' + kind;
    group.className = 'exp-group';
    group.dataset.kind = kind;
    const bar = document.createElement('div');
    bar.className = 'group-bar';
    const name = document.createElement('span');
    name.id = 'group-' + field + '-' + kind;
    name.className = 'group-name';
    Object.assign(name.dataset, taskKinds[kind]);
    group.setAttribute('aria-labelledby', name.id);
    const line = document.createElement('span');
    line.className = 'group-line';
    bar.append(name, line);
    const other = kinds.find(key => key !== kind);
    if (other) {
      const link = document.createElement('a');
      link.className = 'group-link';
      link.href = '#demos/' + field + '/' + other;
      const label = document.createElement('span');
      Object.assign(label.dataset, taskKinds[other]);
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden','true');
      arrow.textContent = kind === kinds[0] ? '↓' : '↑';
      link.append(label, arrow);
      bar.append(link);
    }
    const list = document.createElement('div');
    list.className = 'group-cards';
    list.append(...members);
    group.append(bar, list);
    panel.append(group);
    const firstLink = document.querySelector('.entries a[href="#demo/' + members[0].id.slice(4) + '"]');
    if (firstLink) {
      const title = document.createElement('h4');
      Object.assign(title.dataset, taskKinds[kind]);
      firstLink.before(title);
    }
  }
}
document.querySelectorAll('.exp-panel').forEach(groupExperiments);

const shots=[];
const examples=playlist;
const locale=()=>lang==='zh'?'zh-CN':'en';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const readLanguage=()=>new URLSearchParams(location.search).get('lang')==='zh'?'zh':'en';
let lang=readLanguage(), current=0, playing=!reduced.matches;
let onScreen=true,raf=0,lastState='';
const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6 10 6-10 6z"/></svg>';
const pauseIcon=$('.play').innerHTML;
const buttonHost=$('.thumbs');
function localized(tag,cls,zh,en){
 const node=document.createElement(tag);
 node.className=cls;
 node.dataset.zh=zh;node.dataset.en=en;
 return node;
}
function asset(key){return files[key]}
// Only the blue paths persist. The callout and dimming follow the brief edit flash.
function editFlash(time,start,cut){
 const progress=Math.max(0,Math.min(1,(time-start)/.35,(cut+1.15-time)/.7));
 return progress*progress*(3-2*progress);
}
function showEdit(links,callout,flash){
 links.style.opacity=1-.6*flash;
 callout.style.opacity=flash;
}
// Each illustrative edit follows one continuous path through four layers.
function drawNetwork(graph,columns,x0,step,radius,routes) {
 const make=(name,attrs={})=>{
  const el=document.createElementNS(graph.namespaceURI,name);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  return el;
 };
 const links=make('g',{class:'network-links'});
 const paths=routes.map(()=>make('g',{class:'weight-path',opacity:0}));
 const nodes=make('g',{class:'network-nodes'});
 graph.append(links,...paths,nodes);
 columns.forEach((ys,k)=>ys.forEach((y,i)=>{
  const x=x0+step*k;
  nodes.append(make('circle',{cx:x,cy:y,r:radius}));
  columns[k+1]?.forEach((to,j)=>{
   const edge=make('line',{x1:x,y1:y,x2:x+step,y2:to});
   links.append(edge);
   routes.forEach((route,n)=>{
    if(route[k]===i && route[k+1]===j)paths[n].append(edge.cloneNode());
   });
  });
 }));
 return {links,paths};
}
// Schematic connections illustrate the weight edit, not measured parameter locations.
function createNetworkDiagram(shot,item){
 const [start,cut]=item.breaks;
 const depth=item.id==='glass', robot=item.id==='g1';
 const row=document.createElement('div');
 row.className='camera-diagram';
 const arrow='<path d="M2 8H35M28 1L35 8L28 15"/>';
 row.innerHTML=`
  <div class="lens-input"></div>
  <svg class="input-arrow" viewBox="0 0 37 16">${arrow}</svg>
  <svg class="vg-network" viewBox="0 0 168 86"></svg>
  <div class="vg-key"><svg viewBox="0 0 54 16"><path d="M0 8L11 -2H44L54 8"/></svg></div>
  <div class="vg-output"><svg viewBox="0 0 16 37"><g transform="translate(16 0) rotate(90)">${arrow}<g class="vg-pulse">${arrow}</g></g></svg></div>`;
 const inputBox=row.querySelector('.lens-input');
 const output=row.querySelector('.vg-output');
 if(robot){
  inputBox.append(localized('span','','速度指令','Speed command'),'+',localized('span','','机器人状态','Robot state'));
  row.append(localized('span','vg-label','行走控制网络（MLP）','Walking controller (MLP)'));
  output.append(localized('span','','关节动作','Joint movements'));
 }else{
  const input=new Image();
  input.src=asset(depth?'depthInput':'lens');input.alt='';
  inputBox.append(input,depth?localized('span','','单张照片','Input photo'):localized('span','','鱼眼输入','Fisheye input'));
  row.append(depth?localized('span','vg-label','LingBot-Depth','LingBot-Depth'):localized('span','vg-label','VGGT 神经网络','VGGT neural network'));
  output.append(depth?localized('span','','深度估计','Depth estimate'):localized('span','','三维重建','3D reconstruction'));
 }
 const key=row.querySelector('.vg-key');
 key.append(localized('span','','编辑的权重','Edited weights'));
 const pulse=row.querySelector('.vg-pulse');
 const columns=[[15,43,71],[7,31,55,79],[7,31,55,79],[15,43,71]];
 const route=robot?[1,2,0,0]:depth?[2,2,0,0]:[1,1,0,0];
 const {links,paths:[edit]}=drawNetwork(row.querySelector('.vg-network'),columns,6,52,4.5,[route]);
 shot.append(row);
 let last='';
 return time=>{
  const t=time-cut;
  const flash=editFlash(time,start,cut);
  const level=t<0?flash:.65+.35*flash;
  const glow=t<0?0:Math.max(0,Math.min(1,(.78-t)/.55));
  const state=[level,glow,flash].join(':');
  if(state===last)return;
  last=state;
  edit.style.opacity=level;
  pulse.style.opacity=glow;
  showEdit(links,key,flash);
 };
}
// Schematic paths illustrate successive edits, not measured parameter locations.
function createVaseDiagram(shot, cuts) {
 const diagram=document.createElement('div');
 diagram.className='vase-diagram';
 const right='<svg class="flow-arrow" viewBox="0 0 37 16"><path d="M2 8H35M28 1L35 8L28 15"/></svg>';
 diagram.innerHTML=`
  <div class="field-flow">
   <span class="coordinates">(x, y, z)</span>${right}
   <div class="coordinate-net">
    <svg class="weight-graph" viewBox="0 0 160 86"></svg>
   </div>
   ${right}<span class="field-output">SDF</span>
  </div>
  <div class="surface-step">
   <svg class="surface-arrow" viewBox="0 0 18 30">
    <path d="M9 1V28 M2 21L9 28L16 21"/>
    <path class="render-flash" d="M9 1V28 M2 21L9 28L16 21"/>
   </svg>
  </div>`;
 const net=diagram.querySelector('.coordinate-net');
 const legend=localized('span','edge-label','编辑的权重','Edited weights');
 net.append(localized('span','schema-label','坐标网络（MLP）','Coordinate network (MLP)'));
 const surface=diagram.querySelector('.surface-step');
 surface.append(legend,localized('span','extract-label','提取表面','Surface extraction'));
 const mesh=localized('span','mesh-label','三维网格','3D mesh');
 shot.append(diagram,mesh);

 const flash=diagram.querySelector('.render-flash');
 const layers=[[20,43,66],[8,31,55,78],[8,31,55,78],[20,43,66]];
 const routes=[[0,1,0,0],[1,2,1,1],[2,3,3,2]];
 const {links,paths}=drawNetwork(net.querySelector('.weight-graph'),layers,8,48,4.4,routes);
 let shown='';
 return time=>{
  const flashes=cuts.map(cut=>editFlash(time,cut-1.3,cut));
  const active=Math.max(...flashes);
  // Earlier edits stay visible, dim briefly with the network, then return.
  const levels=cuts.map((cut,i)=>time<cut ? flashes[i] :
   .65*(1-.6*(active-flashes[i]))+.35*flashes[i]);
  const pulse=Math.max(...cuts.map(cut=>time<cut?0:Math.min(1,(cut+1-time)/.68)),0);
  const state=[...levels,pulse,active].join(':');
  if(shown===state)return;
  shown=state;
  showEdit(links,legend,active);
  paths.forEach((path,i)=>path.style.opacity=levels[i]);
  flash.style.opacity=pulse;
 };
}

// Composite all highlights on white so the native video layer
// cannot leave a hairline along fractional display boundaries.
function compositeHighlightFrames(stage,movie){
 if(!movie.requestVideoFrameCallback)return;
 const canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)return;
 canvas.setAttribute('aria-hidden','true');
 function paint(){
  const {videoWidth:w,videoHeight:h}=movie;
  if(movie.readyState<2||!w||!h)return;
  if(canvas.width!==w||canvas.height!==h){
   canvas.width=w;
   canvas.height=h;
   ctx.fillStyle='#fff';
   ctx.fillRect(0,0,w,h);
  }
  // All highlights have a white four-pixel margin. Keep it independent of decoding.
  ctx.drawImage(movie,4,4,w-8,h-8,4,4,w-8,h-8);
  if(!canvas.parentNode){
   stage.append(canvas);
   stage.classList.add('composited');
  }
 }
 // Keep the native poster until the first frame is ready, including when paused.
 movie.addEventListener('loadeddata',paint);
 movie.addEventListener('seeked',paint);
 movie.requestVideoFrameCallback(function frame(){
  paint();
  movie.requestVideoFrameCallback(frame);
 });
}

const networkDiagrams={};
let updateVase;
for(const item of playlist){
 const i=examples.indexOf(item);
 const shot=document.createElement('div');
 shot.className='shot '+item.id;
 shot.dataset.slot=String(item.slot);
 const bg=document.createElement('div');
 bg.className='soft';
 bg.style.backgroundImage='url("'+asset(item.thumb)+'")';
 const stage=document.createElement('div');
 stage.className='reel-stage';
 const movie=document.createElement('video');
 movie.defaultMuted=movie.muted=true;
 movie.playsInline=true;
 movie.disablePictureInPicture=true;
 movie.preload=i===0?'auto':'none';
 movie.poster=asset(item.poster);
 movie.src=asset(item.id);
 if(item.id==='porcelain')updateVase=createVaseDiagram(shot,item.breaks);
 stage.append(movie);
 compositeHighlightFrames(stage,movie);
 if(item.id!=='porcelain')networkDiagrams[item.id]=createNetworkDiagram(shot,item);
 if(item.legend){
  const legend=document.createElement('div');
  legend.className='footlabels';
  item.legend.forEach(pair=>legend.append(localized('span','',...pair)));
  stage.append(legend);
 }
 shot.append(bg,stage);
 $('#visual').append(shot);
 shots.push(shot);
 movie.addEventListener('seeked',()=>{if(i===current && !playing)label()});
 const button=document.createElement('button');
 button.type='button';
 button.className='thumb '+item.id;
 button.dataset.slot=String(item.slot);
 const miniature=new Image();miniature.alt='';miniature.src=asset(item.thumb);
 button.append(miniature);
 button.addEventListener('click',()=>select(i,true));
 buttonHost.append(button);
 thumbs.push(button);
 movie.addEventListener('ended',()=>{
  if(current===i&&playing&&onScreen&&!document.hidden)select((current+1)%examples.length,true);
 });
}
function label(){
 const item=examples[current];
 const time=shots[current].querySelector('video').currentTime;
 const n=item.breaks.filter(sec=>time>=sec).length;
 if(item.id==='porcelain')updateVase(time);
 networkDiagrams[item.id]?.(time);
 const key=[current,lang,n].join('-');
 if(key===lastState)return;
 const state=item.stages[lang][n], description=item.title[lang];
 const diagram=item.id==='porcelain'||!!networkDiagrams[item.id];
 $('#caption').classList.toggle('diagram-title',diagram);
 $('#caption .vase-note').hidden=item.id!=='porcelain';
 $('#caption .depth-note').hidden=item.id!=='glass';
 $('#caption .fisheye-note').hidden=item.id!=='curb';
 $('#caption .g1-note').hidden=item.id!=='g1';
 const filmID={g1:'humanoid-control',curb:'vggt-fisheye',porcelain:'nerf',glass:'lingbot-depth'}[item.id];
 $('.to-film').setAttribute('href','#demo/'+filmID);
 $('#caption .overline').textContent=item.name+(state?' · '+state:'');
 const title=$('#caption p');
 if(item.id==='porcelain' && lang==='en' && description.includes(' to ')){
  const split=description.indexOf(' to ')+1;
  title.replaceChildren(description.slice(0,split),textNode('span',description.slice(split),'title-ending'));
 }else title.textContent=description;
 lastState=key;
}
function translate(){
 document.documentElement.lang=locale();
 document.querySelectorAll('[data-en]').forEach(el=>{
  if (el.matches('.exp-task p')) setEmphasis(el, el.dataset[lang]);
  else el.textContent=el.dataset[lang];
 });
 buttonHost.setAttribute('aria-label',lang==='zh'?'封面演示':'Highlights');
 examples.forEach((item,i)=>{
  const title=item.name+' · '+item.title[lang];
  thumbs[i].setAttribute('aria-label',title);
  thumbs[i].title=title;
 });
 updateLanguageLinks();
 label();toggleButton();measureStage();document.dispatchEvent(new Event('aspire-translate'));
}
function toggleButton(){
 $('.play').innerHTML=playing?pauseIcon:playIcon;
 $('.play').setAttribute('aria-label',lang==='zh'?(playing?'暂停':'播放'):(playing?'Pause':'Play'));
}
function select(index,play){
 const prev=shots[current].querySelector('video');
 prev.pause();current=index;
 shots.forEach((el,i)=>{
  const active=i===index;
  el.classList.toggle('active',active);
  thumbs[i].setAttribute('aria-pressed',String(active));
  thumbs[i].style.setProperty('--elapsed',0);
 });
 const movie=shots[index].querySelector('video');
 if(movie.currentTime!==0)movie.currentTime=0;
 lastState='';playing=play;label();measureStage();toggleButton();sync();
}
function update(){
 const movie=shots[current].querySelector('video');
 if(movie.duration)thumbs[current].style.setProperty('--elapsed',Math.min(movie.currentTime/movie.duration,1));
 label();
 if(!movie.ended&&playing&&onScreen&&!document.hidden)raf=requestAnimationFrame(update);
}
function sync(){
 cancelAnimationFrame(raf);
 const movie=shots[current].querySelector('video');
 if(!playing||!onScreen||document.hidden){movie.pause();return}
 if(movie.ended){select((current+1)%examples.length,true);return}
 movie.play().catch(error=>{
   if(error.name!=='AbortError'&&movie===shots[current].querySelector('video')){
    playing=false;toggleButton();sync();
   }
 });
 raf=requestAnimationFrame(update);
}
$('.cta').onclick=()=>select((current+1)%examples.length,true);
$('.play').onclick=()=>{playing=!playing;toggleButton();sync()};
$('.language').onclick=()=>{
 const items=[...document.querySelectorAll('.exp-panel:not([hidden]) article')];
 const baseline=document.querySelector('.exp-head').getBoundingClientRect().bottom;
 const how=document.getElementById('how-it-works');
 const target=how.getBoundingClientRect().top<=innerHeight*.35 && how.getBoundingClientRect().bottom>innerHeight*.35 ? how : items.find(node=>{const r=node.getBoundingClientRect();return r.bottom>baseline+16 && r.top<innerHeight*.65});
 const before=target?.getBoundingClientRect().top;
 lang=lang==='en'?'zh':'en';
 const url=new URL(location.href);
 if(lang==='zh')url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
 try { history.replaceState(null,'',url); } catch {}
 translate();
 if(target)window.scrollBy({top:target.getBoundingClientRect().top-before,behavior:'instant'});
};
$('.strip').addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 event.preventDefault();
 const target=event.key==='Home'?0:event.key==='End'?examples.length-1:(current+examples.length+(event.key==='ArrowLeft'?-1:1))%examples.length;
 select(target,true);
 thumbs[current].focus({preventScroll:true});
});
new IntersectionObserver(([entry])=>{onScreen=entry.intersectionRatio>=.075;sync()},{threshold:.075}).observe($('#home'));
document.addEventListener('visibilitychange',sync);
reduced.addEventListener('change',({matches})=>{if(matches){playing=false;toggleButton();sync()}});

function measureStage(){
 const root=$('#home');
 const home=root.getBoundingClientRect();
 const mobile=innerWidth<=760;
 const cap=$('#caption');
 const top=mobile?$('.lead').getBoundingClientRect().bottom-home.top:document.querySelector('header').offsetHeight;
 const end=mobile?$('.strip').getBoundingClientRect().top-home.top:home.height;
 const spare=Math.max(0,end-top);
 const offset=mobile?Math.min(50,Math.max(10,spare*.095)):Math.min(106,Math.max(17,spare*.092));
 const capTop=Math.round(top+offset*(cap.classList.contains('diagram-title') ? .62:1));
 const hMeta=parseFloat(getComputedStyle(cap.querySelector('.overline')).lineHeight);
 const hText=parseFloat(getComputedStyle(cap.querySelector('p')).lineHeight);
 const gap=parseFloat(getComputedStyle(cap.querySelector('p')).marginTop);
 const diagram=cap.classList.contains('diagram-title');
 const occupied=diagram?cap.offsetHeight+Math.min(18,spare*.028):hMeta+gap+2*hText;
 const start=capTop+occupied+(mobile?0:4);
 const edge=mobile?Math.max(8,.045*spare):Math.round(Math.min(.117*home.height,113));
 root.style.setProperty('--copy-start',capTop+'px');
 root.style.setProperty('--reel-top',start+'px');
 root.style.setProperty('--reel-bottom',(home.height-end+edge)+'px');
}
const geometryObserver=new ResizeObserver(measureStage);
['#home','.lead','.strip','#caption'].forEach(sel=>geometryObserver.observe($(sel)));
window.addEventListener('resize',measureStage);
document.fonts.ready.then(measureStage);

;(() => {
 const masthead=document.querySelector('header');
 const section=document.getElementById('experiments');
 const tabs=[...section.querySelectorAll('[role=tab]')];
 const panels=[...section.querySelectorAll('[role=tabpanel]')];
 const menu=masthead.querySelector('.section-toggle');
 const links=document.getElementById('section-links');
 const destinations=[...links.querySelectorAll('a')].map(link=>[link,document.getElementById(link.hash.slice(1))]);
 function setHeader(){
    const line=Math.min(window.innerHeight*.46,330);
    masthead.classList.toggle('compact',window.scrollY>45);
    for(const [link,block] of destinations){
      const rect=block.getBoundingClientRect();
      if(rect.top<=line && rect.bottom>line) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
 }
 function closeMenu(){menu.setAttribute('aria-expanded','false')}
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true')));
 document.addEventListener('click',event=>{if(!menu.contains(event.target))closeMenu()});
 document.addEventListener('focusin',event=>{if(!links.contains(event.target)&&!menu.contains(event.target))closeMenu()});
 document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
      closeMenu();
      menu.focus({preventScroll:true});
    }
 });
 matchMedia('(max-width:760px)').addEventListener('change',closeMenu);
 document.addEventListener('aspire-translate',()=>requestAnimationFrame(setHeader));
 function activate(index,goTop=true){
    const inView=section.getBoundingClientRect().top;
    tabs.forEach((button,n)=>{
      button.setAttribute('aria-selected',String(n===index));
      button.tabIndex=n===index?0:-1;
      panels[n].hidden=n!==index;
    });
    document.dispatchEvent(new Event('aspire-tab'));
    if(goTop && (inView<0||inView>65)) section.scrollIntoView({behavior:'instant',block:'start'});
    setHeader();
 }
 tabs.forEach((button,index)=>{
   button.addEventListener('click',()=>activate(index));
   button.addEventListener('keydown',event=>{
     const target={ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
     if(target===undefined) return;
     event.preventDefault();
     activate(target);
     tabs[target].focus({preventScroll:true});
   });
 });
 function goToFilm(hash,focus=false) {
   const target=document.getElementById(hash.substring(1));
   if(!target||!target.classList.contains('experiment-text'))return false;
   const panel=target.closest('.exp-panel');
   activate(panels.indexOf(panel),false);
   const heading=section.querySelector('.exp-head');
   const offset=parseFloat(getComputedStyle(section).getPropertyValue('padding-top'))+(getComputedStyle(heading).position==='sticky'?heading.offsetHeight:0);
   const anchor=target.matches('.group-cards > article:first-child') ? target.closest('.exp-group') : target;
   const pos=window.scrollY+anchor.getBoundingClientRect().top-offset;
   window.scrollTo({top:Math.max(0,pos),behavior:'instant'});
   if(focus){
     target.setAttribute('tabindex','-1');
     target.focus({preventScroll:true});
   }
   setHeader();
   return true;
 }
 function visit(sectionHash) {
    try {history.pushState(null, '', sectionHash)} catch {location.hash=sectionHash}
 }
 function jumpTo(hash, focus=false) {
    if (hash.startsWith('#demo/')) hash = '#exp-'+hash.slice(6);
    if (hash.startsWith('#exp-')) return goToFilm(hash,focus);
    if (hash.startsWith('#demos/')) {
      const group=document.getElementById(hash.slice(1));
      if (group?.classList.contains('exp-group')) return goToFilm('#'+group.querySelector('article').id,focus);
      const index=panels.findIndex(p=>p.id==='exp-panel-'+hash.split('/')[1]);
      if (index >= 0) activate(index,false);
      hash='#experiments';
    }
    const aliases={'#demos':'experiments','#results':'experiments','#top':'home','#overview':'home','#core-idea':'method','#about':'method'};
    const el=document.getElementById(aliases[hash] || hash.slice(1));
    if (!el) return false;
    el.scrollIntoView({behavior:'instant',block:'start'});
    return true;
 }
 for (const button of tabs) {
    button.addEventListener('click',()=>visit('#demos/'+button.id.slice(8)));
 }
 document.querySelectorAll('.to-film, .entries a, .group-link').forEach(link=>{
    link.addEventListener('click',event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
      event.preventDefault();
      if (directory.open) directory.close();
      if(jumpTo(link.hash,event.detail===0)) visit(link.hash);
    });
 });
 const seen=location.hash;
 window.addEventListener('hashchange',()=>jumpTo(location.hash));
 window.addEventListener('popstate',()=>{const next=readLanguage(); if(lang!==next){lang=next;translate()}});
 if (seen) {
    requestAnimationFrame(()=>jumpTo(seen));
    document.fonts.ready.then(()=>{ if (seen===location.hash) jumpTo(seen) });
 }
 window.addEventListener('scroll',setHeader,{passive:true});
 window.addEventListener('resize',setHeader);
 window.addEventListener('pageshow',setHeader);
 setHeader();
})();
;(() => {
 const mediaVersion=file=>file.startsWith('humanoid-control-')?'?v=g1-backflip-1':file.startsWith('vggt-fisheye-')?'?v=roof2':file.startsWith('tts-')?'?v=f5-localized-2':'';
 const posterFor=file=>'covers/'+file+'.webp'+(mediaVersion(file)||'?v=uniform-6740fd9');
 const movieFor=file=>'media/'+file+'.mp4'+(/^lingbot-(zh|en)$/.test(file)?'?v=7scenes-474-9623':mediaVersion(file));
 const sourceFor=(el,link)=>link.href;
const moments={
 qwen:[[8.5,"The system prompt","原模型如何使用系统提示词"],[25.6,"Writing the rule into weights","将外发规则写入权重"],[39.4,"Applying the policy without repeating it","省去系统提示词"],[47.2,"Looking up and emailing warehouse records","仓库报表查询与外发"],[62.8,"Catalog and recruiting emails","商品目录与招聘邮件"],[82.6,"Cold-start latency","冷启动延迟"]],
 deepseek:[[9.4,"How fast a bean sprout grows","豆苗生长题"],[22.6,"Editing the weights","编辑权重"],[36.4,"When to stop reasoning","何时结束推理"],[60.4,"Comparing bean sprout calculations","豆苗生长题对比"],[94.6,"Arithmetic problem","运算题"],[127,"Same answer, fewer tokens","相同答案，更少的 token"],[134.8,"60 GSM8K problems","60 道 GSM8K 数学题"]],
 jepa:[[6.7,"Encode the avoidance rule","写入避让规则"],[20,"How the planner chooses a route","规划器如何选路"],[30,"Start A · Compare routes","起点 A · 路线对比"],[38.3,"Start B · Move left","起点 B · 向左移动"],[50.2,"Start C · Move right","起点 C · 向右移动"],[62.2,"Start D · Near the center","起点 D · 靠近中心"],[74.3,"Results across 24 starts","24 个起点的结果"]],
 sam3:[[0,'Overview','概览'],[6.8,'Freeing neurons and writing a rule','腾空与写入原理'],[15.2,'Excluding people from a selection','同图隐私区分'],[20.6,'Text, box and click prompts','换词、同框与点击'],[27.2,'Excluding people in video and undoing the edit','视频隐身与还原'],[34.4,'New words and Chinese prompts','零图新词与中文']],
 'vggt-fisheye':[[4.4,'Street curb','街道路沿'],[10.8,'Door frame and walls','门框与墙面'],[17,'Rails above the lab bench','实验台横杆'],[23.5,'Ceiling panels','吊顶板缝']],
 nerf:[[15,'Recolor the bucket','铲斗换色'],[105,'One edit, 128 chairs','一次编辑，128 款椅子'],[162,'Emboss a star','星形浮雕']],
 'vggt-omega':[[19,'Remove people','移除人物，保留冲浪板'],[43,'Remove cats','移除猫'],[59,'Remove cars','移除汽车，保留气球']],
 'pi05-prog':[[5.4, 'Pruning without fine-tuning', '零微调裁剪对比'], [13.2, 'How G-Schur compensates', '舒尔补权重补偿原理'], [28.8, '0.42 s → 0.08 s compute time', '同任务 0.42 s → 0.08 s 实测'], [41.4, '40-task LIBERO generalization', '40 任务多场景泛化']],
 'pi05-adapt':[[13, "Adapting to one camera", "适配单相机抓取"], [25, "Wrist camera noise", "腕部相机花屏"], [32, "Restore original weights", "恢复原权重"], [38, "Wrist camera blackout", "腕部相机黑屏"], [48, "Main camera occlusion", "主相机遮挡"]],
 lingbot:[[13.5,'Pruning a feed-forward layer','压缩前馈层'],[28,'Compare point clouds','点云重建对比'],[48,'Camera trajectory error','相机轨迹误差']],
 'lingbot-depth':[[17,'How weights are edited','原位编辑流程'],[32,'Correcting depth on a full-length mirror','落地镜深度修复'],[52,'Comparing point clouds of a glass door','玻璃门点云对比'],[68,'Checking depth accuracy in ordinary rooms','普通室内深度保持']],
 infinisplat:[[29,'How weights are edited','原位编辑流程'],[43.5,'Remove floating artifacts','去除悬浮伪影'],[52,'LEGO loader','LEGO 装载机'],[60,'Mini refrigerator','迷你冰箱']],
 tts:[[23.7,'Unedited voice cloning','编辑前克隆效果'],[41.4,'Target voice muted','目标声音静音'],[51.6,'Testing two non-target voices','保留女声与相近男声'],[81.5,'Testing new recordings and text','新录音与新文本拦截'],[105.0,'50 independent edits','50 位说话人复测']],
 pinn:[[6, "Airfoil pressure", "翼型压力分布"], [22, "How pruning affects flow estimates", "裁剪对流场模拟的影响"], [37, "Adjust readout weights", "调整读出权重"], [49, "Flow error after compression", "压缩后的流场误差"], [66, "Pipe flow", "管道流动"], [73, "Test on new samples", "更换样本验证"]],
 'supermimic-g1':[[19.0, 'Dance & floor get-up', '舞蹈与地面起身'], [33.8, 'Comparing with magnitude pruning', '对比直接剪枝'], [46.6, '1.18× CPU speedup', '1.18× CPU 提速'], [52.2, '328-run benchmark', '328 次仿真统计']],
 'humanoid-control':[[12, "Backflip on command", "速度指令触发后空翻"], [16.8, "Backflip in slow motion", "后空翻慢动作对比"], [28.8, "Preparing the three speed ranges", "三档动作编辑准备"], [33.6, "First edit · Three motions", "第一轮 · 写入三档动作"], [48, "Second edit · Replace all three", "第二轮 · 替换三档动作"], [62.4, "Third edit · Replace all three again", "第三轮 · 再次替换三档动作"]]
}
 function addChapters(el, video) {
   const cues=moments[el.dataset.film];
   if (!cues) return;
   const menu=document.createElement('details');
   menu.className='chapters';
   const button=document.createElement('summary');
   button.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M1 4h2m3 0h13M1 10h2m3 0h13M1 16h2m3 0h13" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span data-zh="章节" data-en="Chapters"></span>';
   function updateLabel(){button.setAttribute('aria-label',text('章节','Chapters'))}
   updateLabel();
   document.addEventListener('aspire-translate',updateLabel);
   const list=document.createElement('div');
   for (const [time,en,zh] of cues) {
     const jump=document.createElement('button');
     jump.type='button';
     const caption=document.createElement('span');
     Object.assign(caption.dataset,{en,zh});
     jump.append(textNode('time',formatTime(time)),caption);
     jump.addEventListener('click',()=>{
       menu.open=false;
       if (video.hidden) load(el,true,time);
       else {
         if(video.readyState) video.currentTime=time;
         else video.onloadedmetadata=()=>{video.currentTime=time};
         video.play().catch(()=>{});
       }
       video.focus({preventScroll:true});
     });
     list.append(jump);
   }
   menu.append(button,list);
   el.querySelector('.expand').before(menu);
   document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
   menu.addEventListener('keydown',e=>{if (e.key==='Escape'){menu.open=false;button.focus()}});
   menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false});
 }
 const elements=[...document.querySelectorAll('.film')];
 const positions=new WeakMap();
 let loaded=null;
 const text=(zh,en)=>lang==='zh'?zh:en;
 function show(el){
   const v=el.querySelector('video');
   const active=loaded===el && !v.paused && !v.ended;
   const resume=positions.has(el)||(!v.hidden && v.currentTime>.1 && !v.ended);
   const action=active?text('暂停','Pause'):resume?text('继续播放','Resume'):text('播放','Play');
   el.querySelector('.play-text').textContent=action;
   el.querySelector('.player-dot path').setAttribute('d',active?'M5 3H8.5V17H5ZM11.5 3H15V17H11.5Z':'M5 3L17 10 5 17Z');
   const title=el.closest('article').querySelector('h3').textContent;
   v.setAttribute('aria-label', title);
   el.querySelector('.film-launch').setAttribute('aria-label',action+' · '+title);
   el.querySelector('.expand').setAttribute('aria-label',text('放大播放','Expand video'));
   el.querySelector('.copy-link').setAttribute('aria-label',text('复制链接','Copy link'));
   el.style.setProperty('--watched',100*(positions.get(el)||0)+'%');
 }
 function release(el,finished=false){
   const v=el.querySelector('video');
   if(!finished && isFinite(v.duration) && v.currentTime>.15 && v.duration-v.currentTime>.3)positions.set(el,v.currentTime/v.duration);
   else if(finished||isFinite(v.duration))positions.delete(el);
   v.pause();v.onloadedmetadata=null;v.removeAttribute('src');v.removeAttribute('poster');v.load();
   v.hidden=true;el.querySelector('.film-launch').hidden=false;
   if(loaded===el)loaded=null;
   show(el);
 }
 function load(el,auto=true,start=null){
   if(loaded && loaded!==el)release(loaded);
   loaded=el;
   const v=el.querySelector('video'),link=el.querySelector('.retry-film');
   v.hidden=false;
   el.querySelector('.film-launch').hidden=true;
   link.hidden=true;
   const fraction=positions.get(el)||0;
   v.onloadedmetadata=()=>{
     if(start!==null) v.currentTime=start;
     else if(fraction>0 && isFinite(v.duration))v.currentTime=Math.min(v.duration-.1,v.duration*fraction);
   };
   v.preload='metadata';
   v.poster=posterFor(el.dataset.film+'-'+lang);
   v.src=sourceFor(el,link);
   el.dataset.replay=auto?'1':'0';
   if(auto)v.play().catch(()=>{});
   show(el);
 }
 function localize(el){
   if(el.dataset.language===lang)return;
   const v=el.querySelector('video'),link=el.querySelector('.retry-film');
   const file=el.dataset.film+'-'+lang;
   el.dataset.language=lang;
   const img=el.querySelector('.film-poster');
   if(el.dataset.film===stories[0].id)img.loading='eager';
   img.src=posterFor(file);
   link.href=movieFor(file);
   link.hidden=true;
   if(loaded===el){
     const active=!v.paused;
     release(el);
     if(!el.closest('[hidden]'))load(el,active);
   }
   show(el);
 }
 const obs=new IntersectionObserver(entries=>{
   for(const e of entries){
     if(e.isIntersecting || loaded!==e.target || e.target.contains(document.fullscreenElement))continue;
     const v=e.target.querySelector('video');
     if(document.pictureInPictureElement!==v && !v.webkitDisplayingFullscreen)v.pause();
   }
 });
 async function copyLink(el){
   const a=el.querySelector('.copy-link'),label=a.querySelector('span');
   let copied=false;
   try{await navigator.clipboard.writeText(a.href);copied=true}catch{
     const t=document.createElement('textarea');
     t.value=a.href;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:-9999px';
     document.body.append(t); t.select();
     try{copied=document.execCommand('copy')}catch{}
     t.remove();
     a.focus({preventScroll:true});
   }
   if(!copied){window.prompt(text('复制链接','Copy link'),a.href);return}
   a.classList.add('done');label.textContent=text('已复制','Copied');
   a.setAttribute('aria-label',label.textContent);
   setTimeout(()=>{a.classList.remove('done');label.textContent=text('复制链接','Copy link');a.setAttribute('aria-label',label.textContent)},1600);
 }
 for(const el of elements){
   const v=el.querySelector('video'),b=el.querySelector('.film-launch');
   addChapters(el,v);
   b.addEventListener('click',e=>{load(el);if(!e.detail)v.focus({preventScroll:true})});
   el.querySelector('.toggle').addEventListener('click',()=>{
      if(v.hidden)load(el);else if(v.paused)v.play().catch(()=>{});else v.pause();
   });
   el.querySelector('.expand').addEventListener('click',()=>{
     if(v.hidden)load(el);
     if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.focus());
     else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();
     else v.focus();
   });
   el.querySelector('.copy-link').addEventListener('click',e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();copyLink(el);
   });
   v.addEventListener('error',()=>{
     if(!v.hasAttribute('src'))return;
     const link=el.querySelector('.retry-film');
     if(v.src!==link.href){
       v.src=link.href;
       if(el.dataset.replay==='1')v.play().catch(()=>{});
       return;
     }
     release(el);link.hidden=false;
   });
   v.addEventListener('play',()=>show(el));
   v.addEventListener('pause',()=>show(el));
   v.addEventListener('ended',()=>{
     if(!document.fullscreenElement && !v.webkitDisplayingFullscreen)release(el,true);
     else show(el);
   });
   obs.observe(el);
 }
 document.addEventListener('aspire-translate',()=>elements.forEach(localize));
 document.addEventListener('aspire-tab',()=>{
   if(loaded && loaded.closest('[hidden]'))release(loaded);
 });
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden && loaded && !document.pictureInPictureElement)loaded.querySelector('video').pause();
 });

})();

translate();
select(0,playing);
