'use strict';
const files = {
  "first": "highlights/first.jpg",
  "comparison": "highlights/comparison.jpg",
  "porcelain": "highlights/porcelain.mp4",
  "plain": "highlights/plain.jpg",
  "handles": "highlights/handles.jpg",
  "glass": "highlights/depth-edit.mp4",
  "depthStart": "highlights/depth-start.jpg",
  "depthInput": "highlights/depth-input.jpg",
  "turn": "highlights/turn.jpg",
  "curb": "highlights/curb.mp4",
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
      "zh": "编辑网络权重，让 VGGT 适配鱼眼镜头",
      "en": "Editing VGGT’s weights to handle fisheye images"
    },
    "breaks": [
      2.09375,
      2.7916666666666665
    ],
    "zh": [
      [
        "原始模型",
        "编辑网络权重，让 VGGT 适配鱼眼镜头"
      ],
      [
        "编辑网络权重",
        "编辑网络权重，让 VGGT 适配鱼眼镜头"
      ],
      [
        "编辑后模型",
        "编辑网络权重，让 VGGT 适配鱼眼镜头"
      ]
    ],
    "en": [
      [
        "Original model",
        "Editing VGGT’s weights to handle fisheye images"
      ],
      [
        "Editing weights",
        "Editing VGGT’s weights to handle fisheye images"
      ],
      [
        "Edited model",
        "Editing VGGT’s weights to handle fisheye images"
      ]
    ]
  },
  {
    "id": "porcelain",
    "slot": 3,
    "ready": true,
    "name": "NeuS",
    "thumb": "handles",
    "poster": "plain",
    "title": {
      "zh": "编辑网络权重，重塑三维瓷瓶",
      "en": "Reshape a vase by editing weights"
    },
    "breaks": [
      0.875,
      2.7916666666666665,
      4.708333333333333
    ],
    "zh": [
      [
        "三维形状编辑",
        "编辑网络权重，重塑三维瓷瓶"
      ],
      [
        "第一次编辑",
        "编辑网络权重，重塑三维瓷瓶"
      ],
      [
        "第二次编辑",
        "编辑网络权重，重塑三维瓷瓶"
      ],
      [
        "第三次编辑",
        "编辑网络权重，重塑三维瓷瓶"
      ]
    ],
    "en": [
      [
        "3D shape editing",
        "Reshape a vase by editing weights"
      ],
      [
        "First edit",
        "Reshape a vase by editing weights"
      ],
      [
        "Second edit",
        "Reshape a vase by editing weights"
      ],
      [
        "Third edit",
        "Reshape a vase by editing weights"
      ]
    ]
  },
  {
    "id": "glass",
    "slot": 5,
    "ready": true,
    "name": "LingBot-Depth",
    "thumb": "turn",
    "poster": "depthStart",
    "title": {
      "zh": "编辑网络权重，修正玻璃和镜面的深度估计",
      "en": "Editing weights to correct depth estimates for glass and mirrors"
    },
    "breaks": [
      3,
      4
    ],
    "zh": [
      [
        "原始模型",
        "编辑网络权重，修正玻璃和镜面的深度估计"
      ],
      [
        "编辑网络权重",
        "编辑网络权重，修正玻璃和镜面的深度估计"
      ],
      [
        "编辑后模型",
        "编辑网络权重，修正玻璃和镜面的深度估计"
      ]
    ],
    "en": [
      [
        "Original model",
        "Editing weights to correct depth estimates for glass and mirrors"
      ],
      [
        "Editing weights",
        "Editing weights to correct depth estimates for glass and mirrors"
      ],
      [
        "Edited model",
        "Editing weights to correct depth estimates for glass and mirrors"
      ]
    ]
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
const taskKinds = {
  editing: {zh: '规则编辑', en: 'Rule editing'},
  compression: {zh: '模型压缩', en: 'Model compression'}
};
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
// Schematic connections illustrate the weight edit, not measured parameter locations.
function createCameraDiagram(shot,movie,item){
 const [start,cut]=item.breaks;
 const depth=item.id==='glass';
 const row=document.createElement('div');
 row.className='camera-diagram';
 const input=new Image();
 input.src=asset(depth?'depthInput':'lens');input.alt='';
 const arrow='<path d="M2 8H35M28 1L35 8L28 15"/>';
 row.innerHTML=`
  <div class="lens-input"></div>
  <svg class="input-arrow" viewBox="0 0 37 16">${arrow}</svg>
  <svg class="vg-network" viewBox="0 0 168 86">
   <g class="vg-links"></g><g class="vg-edit"></g><g class="vg-nodes"></g>
  </svg>
  <div class="vg-key"><svg viewBox="0 0 54 16"><path d="M0 8L11 -2H44L54 8"/></svg></div>
  <div class="vg-output"><svg viewBox="0 0 16 37"><g transform="translate(16 0) rotate(90)">${arrow}<g class="vg-pulse">${arrow}</g></g></svg></div>`;
 row.querySelector('.lens-input').append(input,depth?localized('span','','单张照片','Input photo'):localized('span','','鱼眼输入','Fisheye input'));
 row.append(depth?localized('span','vg-label','LingBot-Depth','LingBot-Depth'):localized('span','vg-label','VGGT 神经网络','VGGT neural network'));
 const key=localized('span','','权重','Weights');
 row.querySelector('.vg-key').append(key);
 row.querySelector('.vg-output').append(depth?localized('span','','深度估计','Depth estimate'):localized('span','','三维重建','3D reconstruction'));
 const links=row.querySelector('.vg-links'),nodes=row.querySelector('.vg-nodes');
 const edit=row.querySelector('.vg-edit'),pulse=row.querySelector('.vg-pulse');
 const columns=[[15,43,71],[7,31,55,79],[7,31,55,79],[15,43,71]];
 // Each highlighted edge ends at the start of the next one.
 const route=depth?[2,2,0,0]:[1,1,0,0];
 const make=(name,attrs)=>{
  const el=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  return el;
 };
 columns.forEach((ys,k)=>ys.forEach((y,i)=>{
  const x=6+52*k;
  nodes.append(make('circle',{cx:x,cy:y,r:4.5}));
  columns[k+1]?.forEach((to,j)=>{
   const edge=make('line',{x1:x,y1:y,x2:x+52,y2:to});
   links.append(edge);
   if(route[k]===i&&route[k+1]===j)edit.append(edge.cloneNode());
  });
 }));
 shot.append(row);
 // VGGT crossfades at frame 67 of 167. The depth views cut at 4 seconds.
 const before=cut/4,after=depth?1:(167/24-cut)/4;
 movie.defaultPlaybackRate=before;
 let last='';
 return (time,phase)=>{
  const rate=phase===2?after:before;
  if(movie.playbackRate!==rate)movie.playbackRate=rate;
  const t=(time-cut)/rate;
  const level=Math.max(0,Math.min(1,(time-start)/before/.28,(1.12-t)/.55));
  const glow=depth&&t<0?0:Math.max(0,Math.min(1,(t+.21)/.17,(.78-t)/.55));
  const state=[level,glow,lang].join(':');
  if(state===last)return;
  last=state;
  edit.style.opacity=level;
  pulse.style.opacity=glow;
  row.classList.toggle('editing',level>.25);
  key.textContent=level>.25?(lang==='zh'?'编辑的权重':'Edited weights'):key.dataset[lang];
 };
}
// The drawing explains weights, not the positions of measured NeuS parameters.
// One node per layer defines a continuous path. Label its last edge.
function createVaseDiagram(shot, movie, cuts) {
 const ns='http://www.w3.org/2000/svg';
 const svg=(type,props)=>{
  const node=document.createElementNS(ns,type);
  for(const [key,value] of Object.entries(props)) node.setAttribute(key,value);
  return node;
 };
 const graph=svg('svg',{viewBox:'0 0 340 86',class:'weight-graph'});
 const layers=[[20,43,66],[8,31,55,78],[8,31,55,78],[20,43,66]];
 const points=layers.map((ys,k)=>ys.map(y=>[98+48*k,y]));
 const edits=[
  {route:[0,1,0,0], leader:'M218 14V3H256L267 14', y:14},
  {route:[1,2,1,1], leader:'M230 40L244 32H256L267 43', y:43},
  {route:[2,2,3,2], leader:'M218 72V83H256L267 72', y:72}
 ];
 const edges=new Map();
 for(let k=0;k<points.length-1;k++){
  for(const [i,[x1,y1]] of points[k].entries()){
   for(const [j,[x2,y2]] of points[k+1].entries()){
    const edge=svg('line',{x1,y1,x2,y2,class:'connection'});
    graph.append(edge);
    edges.set([k,i,j].join('-'),edge);
   }
  }
 }
 const edit=svg('g',{class:'updated-weights'});
 edit.style.opacity=0;
 graph.append(edit);
 for (const [cx,cy] of points.flat()) graph.append(svg('circle',{cx,cy,r:4.4,class:'neuron'}));
 // Anchor the left label to a neuron and the right label to the current weight.
 graph.append(svg('path',{d:'M92 43H71',class:'leader'}));
 const pointer=svg('path',{class:'leader'});
 graph.append(pointer);
 const diagram=document.createElement('div');
 diagram.className='vase-diagram';
 const legend=localized('span','edge-label','权重','Weights');
 diagram.append(localized('span','schema-label','坐标网络（MLP）','Coordinate network (MLP)'),graph,localized('span','node-label','神经元','Neuron'),legend);
 const arrow=svg('svg',{viewBox:'0 0 18 30'});
 arrow.append(svg('path',{d:'M9 1V28 M2 21L9 28L16 21'}));
 const flash=arrow.firstElementChild.cloneNode();
 flash.setAttribute('class','render-flash');
 arrow.append(flash);
 const render=document.createElement('div');
 render.className='vase-render';
 render.append(arrow,localized('span','','三维形状','3D shape'));
 shot.append(diagram,render);
 // At 24 fps, show each edit four seconds apart, then leave six seconds
 // for the final rotation. Keep the graph and arrow on the source cuts.
 const rates=[21/(24*4),46/(24*4),46/(24*4),54/(24*6)];
 const cue=1.3;
 movie.defaultPlaybackRate=rates[0];
 let shown='', selected=-1;
 return (time,phase)=>{
  if (movie.playbackRate!==rates[phase]) movie.playbackRate=rates[phase];
  const cut=cuts[phase-1];
  const previous=phase>0?(time-cut)/rates[phase]:Infinity;
  const until=phase<3?(cuts[phase]-time)/rates[phase]:Infinity;
  const level=Math.max(0,Math.min(1,Math.max((cue-until)/.45,(1.35-previous)/.65)));
  const index=Math.max(0, Math.min(edits.length-1, until<cue ? phase : phase-1));
  if(index!==selected){
   const {route,leader,y}=edits[index];
   edit.replaceChildren(...route.slice(1).map((j,k)=>edges.get([k,route[k],j].join('-')).cloneNode()));
   pointer.setAttribute('d',leader);
   legend.style.setProperty('--label-y', y-43);
   selected=index;
  }
  // Pulse on the output cut, independently of the earlier weight highlight.
  const pulse=Math.min(1,Math.max(0,(1-previous)/.68));
  const state=[phase,level,pulse,lang].join(':');
  if(shown===state)return;
  shown=state;
  edit.style.opacity=level;
  flash.style.opacity=pulse;
  const active=level>.32;
  diagram.classList.toggle('editing',active);
  legend.textContent=active?(lang==='zh'?'编辑的权重':'Edited weights'):legend.dataset[lang];
 };
}

const cameraDiagrams={};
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
 if(item.id==='porcelain')updateVase=createVaseDiagram(shot,movie,item.breaks);
 stage.append(movie);
 if(item.id==='curb'||item.id==='glass')cameraDiagrams[item.id]=createCameraDiagram(shot,movie,item);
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
 if(item.id==='porcelain')updateVase(time,n);
 cameraDiagrams[item.id]?.(time,n);
 const key=[current,lang,n].join('-');
 if(key===lastState)return;
 const [state,description]=item[lang][n];
 const diagram=item.id==='porcelain'||!!cameraDiagrams[item.id];
 $('#caption').classList.toggle('diagram-title',diagram);
 $('#caption .vase-note').hidden=item.id!=='porcelain';
 $('#caption .depth-note').hidden=item.id!=='glass';
 $('#caption .fisheye-note').hidden=item.id!=='curb';
 const filmID={curb:'vggt-fisheye',porcelain:'nerf',glass:'lingbot-depth'}[item.id];
 $('.to-film').setAttribute('href','#demo/'+filmID);
 $('#caption .overline').textContent=item.name+(state?' · '+state:'');
 $('#caption p').textContent=description;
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
 const posterFor=file=>'covers/'+file+'.webp?v='+(file.startsWith('tts-')?'f5-localized-2':'uniform-6740fd9');
 const movieFor=file=>'media/'+file+'.mp4'+(file.startsWith('tts-')?'?v=f5-localized-2':'');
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
 'pi05-adapt':[[13, "Prepare backup weights", "预先计算备用权重"], [25, "Wrist camera noise", "腕部相机花屏"], [32, "Restore original weights", "恢复原权重"], [38, "Wrist camera blackout", "腕部相机黑屏"], [48, "Main camera occlusion", "主相机遮挡"]],
 lingbot:[[13.5,'Pruning a feed-forward layer','压缩前馈层'],[28,'Compare point clouds','点云重建对比'],[48,'Camera trajectory error','相机轨迹误差']],
 'lingbot-depth':[[17,'How weights are edited','原位编辑流程'],[32,'Correcting depth on a full-length mirror','落地镜深度修复'],[52,'Comparing point clouds of a glass door','玻璃门点云对比'],[68,'Checking depth accuracy in ordinary rooms','普通室内深度保持']],
 infinisplat:[[29,'How weights are edited','原位编辑流程'],[43.5,'Remove floating artifacts','去除悬浮伪影'],[52,'LEGO loader','LEGO 装载机'],[60,'Mini refrigerator','迷你冰箱']],
 tts:[[23.7,'Unedited voice cloning','编辑前克隆效果'],[41.4,'Target voice muted','目标声音静音'],[51.6,'Testing two non-target voices','保留女声与相近男声'],[81.5,'Testing new recordings and text','新录音与新文本拦截'],[105.0,'50 independent edits','50 位说话人复测']],
 pinn:[[6, "Airfoil pressure", "翼型压力分布"], [22, "Estimating flow error before pruning", "裁剪前预测误差"], [37, "Adjust readout weights", "调整读出权重"], [49, "Predicted and measured flow errors", "预测与实测"], [66, "Pipe flow", "管道流动"], [73, "Test on new samples", "更换样本验证"]],
 'supermimic-g1':[[19.0, 'Dance & floor get-up', '舞蹈与地面起身'], [33.8, 'Comparing with magnitude pruning', '对比直接剪枝'], [46.6, '1.18× CPU speedup', '1.18× CPU 提速'], [52.2, '328-run benchmark', '328 次仿真统计']],
 'humanoid-control':[[16.8, 'One-time setup (9.49 s)', '一次性准备 (9.49 s)'], [21.6, 'Edit 1 · 3 gaits (2.425 ms)', '首次编辑三档步态 (2.425 ms)'], [36.0, 'Edit 2 · Re-edit all 3 (1.275 ms)', '连续再次编辑 (1.275 ms)'], [50.4, 'Edit 3 · Third rewrite (1.274 ms)', '第三次连续编辑 (1.274 ms)']]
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
