'use strict'
const $ = (q,base=document)=>base.querySelector(q)
const $$ = (q,base=document)=>Array.from(base.querySelectorAll(q))
const fields = {vision:['Vision','视觉'],robotics:['Robotics','机器人'],language:['Language','语言'],audio:['Audio','音频'],science:['Science','科学']}
const keys = Object.keys(fields)
const find = id=>stories.find(f=>f.id===id)
const t = (en,zh)=>lang==='zh'?zh:en
const group = field=>t(...fields[field])
const time = s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
const tabs=$('#tabs'),films=$('#films'),cinema=$('#cinema'),directory=$('#directory')
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const fieldAtURL=()=>location.hash.split('/')[1]
const defaultLang=document.documentElement.dataset.locale
const readLanguage=()=>{
 const query=new URL(location.href).searchParams.get('lang')
 return query==='zh'||query==='en'?query:defaultLang
}
let lang=readLanguage()
let field='',large=null
const updatedAssets=new Set()
const assetVersions=new Map([['qwen','lang2'],['deepseek','lang1'],['lingbot','25'],['lingbot-depth','1'],['infinisplat','11'],['sdxl','13'],['vggt-fisheye','1'],['nerf','33'],['vggt-omega','34'],['pi05-prog','aspire3'],['pi05-adapt','v9'],['pinn','v9'],['sam3','aspire2'],['supermimic-g1','2'],['humanoid-control','2'],['tts','v9'],['jepa','1']])
const assetQuery=id=>assetVersions.has(id)?'?v='+assetVersions.get(id):updatedAssets.has(id)?'?v=10':''
const mediaSrc=id=>'media/'+id+'-'+lang+'.mp4'+assetQuery(id)
const filmEl=id=>document.getElementById('demo-'+id)
const initialTitle=()=>t('Weight-Space Programming','权重编辑')
const fieldHash=k=>'#demos/'+k
const filmHash=id=>'#demo/'+id
const storiesFor=k=>stories.filter(f=>f.field===k)
function actionLabel(el,str){el.title=str;el.setAttribute('aria-label',str)}
function urlFor(hash){
 const u=new URL(location.href)
 u.hash=hash
 if(lang!==defaultLang)u.searchParams.set('lang',lang)
 else u.searchParams.delete('lang')
 return u
}
function changeURL(hash,push=false){
 const u=urlFor(hash)
 if(location.href!==u.href){
  try{ history[push?'pushState':'replaceState']({},'',u) }
  catch{ if(location.hash!==hash)location.hash=hash }
 }
 title()
}
function title(){
 const item=location.hash.startsWith('#demo/')?find(fieldAtURL()):null
 document.title=item?item.model+' — '+initialTitle():$('#heading').textContent
}
function updateText(){
 const currentIdea=$('#core-idea figure')
 if(currentIdea.dataset.idea!==lang){
  const other=$('#other-idea').content
  currentIdea.replaceWith(other.firstElementChild)
  other.append(currentIdea)
 }
 document.documentElement.lang=t('en','zh-CN')
 $$('[data-en]').forEach(x=>x.textContent=x.dataset[lang])
 $$('[data-lang]').forEach(el=>actionLabel(el,t('Switch to Chinese','切换至英文')))
 $$('.close').forEach(el=>actionLabel(el,t('Close','关闭')))
 actionLabel($('#indexButton'),t('Demo index','演示目录'))
 tabs.setAttribute('aria-label',t('Demos by field','按领域浏览演示'))
 $('#demos').setAttribute('aria-label',t('Demos','演示'))
 tabs.innerHTML=keys.map(k=>'<button id="tab-'+k+'" role="tab" data-field="'+k+'" aria-controls="films">'+group(k)+'</button>').join('')
 $('#toc').innerHTML=keys.map(k=>'<section class="entries"><h3>'+group(k)+'</h3><div>'+storiesFor(k).map(f=>
  '<a href="'+filmHash(f.id)+'" class="toc-link"><img alt="" width="80" height="45" loading="lazy" src="'+cover(f.id)+'"><span>'+f[lang].title+'</span><small>'+f.model+'</small><time>'+time(f.seconds)+'</time></a>'
 ).join('')+'</div></section>').join('')
 $$('.film').forEach(localize)
 updateSelection()
 title()
}
function updateSelection(){
 if(!field)return
 $$('[data-field]',tabs).forEach(b=>{
  const active=b.dataset.field===field
  b.setAttribute('aria-selected',active)
  b.tabIndex=active?0:-1
 })
 films.setAttribute('aria-labelledby','tab-'+field)
 const next=keys[(keys.indexOf(field)+1)%keys.length]
 $('#nextField').dataset.next=next
 $('#nextField').innerHTML='<span>'+t('Next field','下一个领域')+'</span><strong>'+group(next)+'</strong><img loading="lazy" alt="" src="'+cover(storiesFor(next)[0].id)+'">'
}
const moments={
 qwen:[[8.5,"The system prompt","原模型如何使用系统提示词"],[25.6,"Writing the rule into weights","将外发规则写入权重"],[39.4,"Without the prompt","省去系统提示词"],[47.2,"Warehouse requests","仓库报表查询与外发"],[62.8,"Catalog and recruiting emails","商品目录与招聘邮件"],[82.6,"Cold-start latency","冷启动延迟"]],
 deepseek:[[9.4,"The growth problem","豆苗生长题"],[22.6,"Editing the weights","编辑权重"],[36.4,"When to stop reasoning","何时结束推理"],[60.4,"Growth problem comparison","豆苗生长题对比"],[94.6,"Arithmetic problem","运算题"],[127,"Same answer, fewer tokens","相同答案，更少的 token"],[134.8,"60 GSM8K problems","60 道 GSM8K 数学题"]],
 jepa:[[6.7,"Encode the avoidance rule","写入避让规则"],[20,"How the planner chooses a route","规划器如何选路"],[30,"Start A · Compare routes","起点 A · 路线对比"],[38.3,"Start B · Move left","起点 B · 向左移动"],[50.2,"Start C · Move right","起点 C · 向右移动"],[62.2,"Start D · Near the center","起点 D · 靠近中心"],[74.3,"Results across 24 starts","24 个起点的结果"]],
 sam3:[[0,'Overview','概览'],[6.8,'Weight cartridge','腾空与写入原理'],[15.2,'Same-image privacy','同图隐私区分'],[20.6,'Word, box & click','换词、同框与点击'],[27.2,'Video & instant undo','视频隐身与还原'],[34.4,'New word & Chinese','零图新词与中文']],
 'vggt-fisheye':[[4.4,'Street curb','街道路沿'],[10.8,'Door frame and walls','门框与墙面'],[17,'Lab bench','实验台横杆'],[23.5,'Ceiling panels','吊顶板缝']],
 nerf:[[15,'Recolor the bucket','铲斗换色'],[105,'One edit, 128 chairs','一次编辑，128 款椅子'],[162,'Emboss a star','星形浮雕']],
 'vggt-omega':[[19,'Keep the surfboard','移除人物，保留冲浪板'],[43,'Remove cats','移除猫'],[59,'Keep the balloons','移除汽车，保留气球']],
 'pi05-prog':[[5.4, 'Pruning without fine-tuning', '零微调裁剪对比'], [13.2, 'How G-Schur compensates', '舒尔补权重补偿原理'], [28.8, '0.42 s → 0.08 s compute time', '同任务 0.42 s → 0.08 s 实测'], [41.4, '40-task LIBERO generalization', '40 任务多场景泛化']],
 'pi05-adapt':[[13, "Prepare backup weights", "预先计算备用权重"], [25, "Wrist camera noise", "腕部相机花屏"], [32, "Restore original weights", "恢复原权重"], [38, "Wrist camera blackout", "腕部相机黑屏"], [48, "Main camera occlusion", "主相机遮挡"]],
 lingbot:[[13.5,'Compress a layer','压缩前馈层'],[28,'Compare point clouds','点云重建对比'],[48,'Camera trajectory error','相机轨迹误差']],
 'lingbot-depth':[[17,'How weights are edited','原位编辑流程'],[32,'Floor mirror depth','落地镜深度修复'],[52,'Glass door point cloud','玻璃门点云对比'],[68,'Indoor depth preserved','普通室内深度保持']],
 infinisplat:[[29,'How weights are edited','原位编辑流程'],[43.5,'Football boot','足球战靴'],[52,'LEGO loader','LEGO 装载机'],[60,'Mini refrigerator','迷你冰箱']],
 tts:[[23.7,'Unedited voice cloning','编辑前克隆效果'],[41.4,'Target voice muted','目标声音静音'],[51.6,'Female & similar male','保留女声与相近男声'],[81.5,'New clip & new text','新录音与新文本拦截'],[105.0,'50 independent edits','50 位说话人复测']],
 pinn:[[6, "Airfoil pressure", "翼型压力分布"], [22, "Predict before pruning", "裁剪前预测误差"], [37, "Adjust readout weights", "调整读出权重"], [49, "Predicted vs. measured", "预测与实测"], [66, "Pipe flow", "管道流动"], [73, "Test on new samples", "更换样本验证"]],
 'supermimic-g1':[[19.0, 'Dance & floor get-up', '舞蹈与地面起身'], [33.8, 'vs. Magnitude pruning', '对比直接剪枝'], [46.6, '1.18× CPU speedup', '1.18× CPU 提速'], [52.2, '328-run benchmark', '328 次仿真统计']],
 'humanoid-control':[[16.8, 'One-time setup (9.49 s)', '一次性准备 (9.49 s)'], [21.6, 'Edit 1 · 3 gaits (2.425 ms)', '首次编辑三档步态 (2.425 ms)'], [36.0, 'Edit 2 · Re-edit all 3 (1.275 ms)', '连续再次编辑 (1.275 ms)'], [50.4, 'Edit 3 · Third rewrite (1.274 ms)', '第三次连续编辑 (1.274 ms)']]
}
const alignedCovers=new Set(['qwen','deepseek','pinn','supermimic-g1','jepa','nerf','vggt-omega','sam3','lingbot','sdxl','pi05-prog','pi05-adapt','humanoid-control','tts'])
const cover=id=>{
 const version=assetQuery(id)
 const layout=alignedCovers.has(id)?(version?'&':'?')+(id==='vggt-omega'?'layout=nerf3':'layout=nerf1'):''
 return 'covers/'+id+'-'+lang+'.webp'+version+layout
}
const cueBox=$('#cinemaCues')
function renderCues(el,box){
 const cues=moments[el.dataset.id]
 box.hidden=!cues
 box.replaceChildren()
 el.lastCue=null
 if(!cues)return
 cues.forEach(([pos,en,zh])=>{
   const button=document.createElement('button')
   button.type='button'
   button.dataset.at=pos
   button.innerHTML='<time>'+time(Math.floor(pos))+'</time><span>'+t(en,zh)+'</span>'
   actionLabel(button,t('Play from ','从这里播放 ')+time(Math.floor(pos))+' · '+t(en,zh))
   button.onclick=()=>{
     if(!el.media)loadVideo(el,true,pos)
     else{
       const v=$('.full',el.player)
       if(v.readyState>=1)v.currentTime=pos
       el.media.pos=pos
       el.media.auto=true
       if(v.hasAttribute('src'))v.play().catch(()=>{})
     }
     if(!cinema.open){
       const menu=$('.chapters',el)
       if(menu?.open){
         menu.open=false
         $('summary',menu).focus({preventScroll:true})
       }
       centerStage(el)
     }
   }
   box.append(button)
 })
 highlight(el)
}
function highlight(el){
 const v=$('.full',el.player)
 const data=moments[el.dataset.id]
 if(!data)return
 const selected=el.media&&v.readyState&&!v.ended?data.filter(([t])=>v.currentTime>=t-.04).length-1:-1
 if(el.lastCue===selected&&el.lastView===large)return
 el.lastCue=selected
 el.lastView=large
 for(const box of [$('.segmentbar',el),...(large===el?[cueBox]:[])].filter(Boolean)){
   Array.from(box.children).forEach((btn,i)=>{
     if(i===selected)btn.setAttribute('aria-current','true')
     else btn.removeAttribute('aria-current')
   })
 }
}
function renderResults(panel,results){
 const node=(tag,text)=>{
   const element=document.createElement(tag)
   element.textContent=text
   return element
 }
 panel.classList.toggle('compact',results.length>3)
 panel.replaceChildren(...results.map(({title,text,metrics,summary})=>{
   const section=document.createElement('section')
   section.append(node('h3',title),node('p',text))
   if(summary){
     const line=document.createElement('p')
     summary.split('**').forEach((part,i)=>line.append(i%2?node('strong',part):part))
     section.append(line)
   }
   if(!metrics)return section
   const list=document.createElement('dl')
   for(const [label,original,compressed] of metrics){
     const values=document.createElement('dd')
     const before=node('span',original)
     const after=node('strong',compressed)
     before.title=t('Original','原版')
     after.title=t('After editing','编辑后')
     values.append(before,node('span','→'),after)
     list.append(node('dt',label),values)
   }
   section.append(list)
   return section
 }))
}
function renderCaption(el,f){
 $('.model',el).textContent=f.model
 $('h2',el).textContent=f[lang].title
 $('.explanation',el).textContent=f[lang].description
 if(f[lang].results)renderResults($('.details',el),f[lang].results)
 const menu=$('.chapters',el)
 if(menu){
   const summary=$('summary',menu)
   const label=t('Chapters','章节')
   summary.innerHTML=icon('chapters')+'<span>'+label+'</span>'
   actionLabel(summary,label)
 }
 const toolbar=$('.movie-actions',el)
 toolbar.innerHTML='<button class="action expand stretch">'+icon('enlarge')+'<span>'+t('Expand video','放大播放')+'</span></button>'+
   '<button class="action share">'+icon('link')+'<span aria-live="polite">'+t('Copy link','复制链接')+'</span></button>'
 actionLabel($('.expand',el),t('Expand video','放大播放'))
 actionLabel($('.share',el),t('Copy link','复制链接'))
}
function setPlayState(el){
 const f=find(el.dataset.id)
 const v=$('.full',el.player)
 const control=$('.watch',el)
 const playText=v.ended?t('Replay','重播'):v.paused?t('Play','播放'):t('Pause','暂停')
 actionLabel(control,playText+' · '+f[lang].title)
 control.innerHTML='<span class="control-icon">'+icon(v.ended?'replay':v.paused?'play':'pause')+'</span><span>'+playText+'</span><time>'+time(f.seconds)+'</time>'
}
function localize(el){
 const f=find(el.dataset.id)
 renderCaption(el,f)
 const player=el.player
 actionLabel($('.poster',player),t('Play ','播放 ')+f[lang].title)
 $('.poster img',player).src=cover(f.id)
 $('.loading',player).textContent=t('Loading video…','正在加载视频…')
 $('.full',player).setAttribute('aria-label',f[lang].title)
 setPlayState(el)
 if(moments[f.id]){
   const inlineCues=$('.segmentbar',el)
   if(inlineCues)renderCues(el,inlineCues)
   if(large===el)renderCues(el,cueBox)
 }
}
function createFilm(f,n){
 const el=document.createElement('article')
 el.className='film'
 el.id='demo-'+f.id
 el.dataset.id=f.id
 el.setAttribute('aria-labelledby','title-'+f.id)
 const chapters=moments[f.id]?'<details class="chapters"><summary class="action"></summary><div class="segmentbar"></div></details>':''
 el.innerHTML='<div class="experiment">'+
   '<div class="caption"><strong class="model"></strong><h2 id="title-'+f.id+'"></h2><p class="explanation"></p></div>'+
   '<div class="stage"><div class="player">'+
   '<video class="full" playsinline controls preload="none"></video><span class="loading" role="status" hidden></span>'+
   '<button class="poster"><img '+(n===0?'':'loading="lazy"')+' alt="" width="1440" height="810"></button>'+
   '</div></div><div class="under"><button class="watch"></button>'+chapters+'<div class="movie-actions"></div></div>'+
   '</div><div class="details"></div>'
 el.player=$('.player',el)
 localize(el)
 const v=$('.full',el)
 v.addEventListener('timeupdate',()=>highlight(el))
 for(const event of ['play','pause','ended','emptied']){
   v.addEventListener(event,()=>{setPlayState(el);highlight(el)})
 }
 $('.poster',el).onclick=()=>start(el)
 $('.watch',el).onclick=()=>{if(!v.paused)v.pause();else start(el)}
 el.addEventListener('click',ev=>{
  if(ev.target.closest('.share'))share(el)
  if(ev.target.closest('.expand'))expand(el)
 })
 v.addEventListener('play',()=>{
   if(!el.isConnected)return
   pauseOtherFilms(el)
   if(!cinema.open&&location.hash!==filmHash(f.id))changeURL(filmHash(f.id))
 })
 v.addEventListener('loadedmetadata',()=>{
   const state=el.media
   if(!state)return
   if(state.pos>0&&Number.isFinite(v.duration))v.currentTime=Math.min(state.pos,v.duration)
   $('.loading',el.player).hidden=true
 })
 v.addEventListener('canplay',()=>{
   // Some hosts honor a range probe but send non-seekable media to <video>.
   const state=el.media
   if(!state||!state.streaming||!Number.isFinite(v.duration))return
   state.streaming=false
   if(!v.seekable.length||v.seekable.end(v.seekable.length-1)===0){
     state.auto=!v.paused
     state.pos=state.pos||v.currentTime
     v.pause()
     $('.loading',el.player).hidden=false
     prepareVideo(el,state,true)
   }
 })
 v.addEventListener('error',()=>{
   const state=el.media
   if(!state||!v.hasAttribute('src')||!v.error||!el.isConnected)return
   if(state.objectURL){
     URL.revokeObjectURL(state.objectURL)
     state.objectURL=null
     attachVideo(el,state,state.source)
   }else showMediaError(el)
 })
 return el
}
function pauseOtherFilms(el){
 $$('.film').forEach(other=>{
  if(el===other)return
  if(other.media)other.media.auto=false
  const v=$('.full',other.player)
  if(!v.paused)v.pause()
 })
}
function showMediaError(el){
 const box=el.player
 $('.loading',box).hidden=true
 if($('.fallback',box))return
 const link=document.createElement('a')
 link.className='fallback'
 link.href=mediaSrc(el.dataset.id)
 link.textContent=t('Open video file','打开视频文件')
 box.append(link)
}
function releaseVideo(el){
 const state=el.media
 if(!state)return
 el.media=null
 state.controller.abort()
 const v=$('.full',el.player)
 v.pause()
 v.removeAttribute('src')
 v.load()
 if(state.objectURL)URL.revokeObjectURL(state.objectURL)
}
function attachVideo(el,state,source){
 if(el.media!==state)return
 const v=$('.full',el.player)
 v.preload='auto'
 v.src=source
 if(state.auto)v.play().catch(()=>{})
}
async function prepareVideo(el,state,whole=false){
 const {source,controller}=state
 if(location.protocol==='file:')return attachVideo(el,state,source)
 const signal=controller.signal
 try{
  // Use streaming only when the server actually returns the requested bytes.
  const reply=await fetch(source,whole?{signal}:{signal,headers:{Range:'bytes=1-2'}})
  if(!whole && reply.status===206 && /^bytes 1-2\/\d+$/i.test(reply.headers.get('Content-Range')||'')){
   await reply.arrayBuffer()
   state.streaming=true
   return attachVideo(el,state,source)
  }
  // A server may ignore Range and send a whole MP4. Keep that response
  // and let the browser seek locally, without another full download.
  const file=reply.status===200?reply:await fetch(source,{signal})
  if(!file.ok)throw new Error('Media unavailable')
  const blob=await file.blob()
  if(el.media!==state)return
  state.objectURL=URL.createObjectURL(blob.type==='video/mp4'?blob:blob.slice(0,blob.size,'video/mp4'))
  attachVideo(el,state,state.objectURL)
 }catch(err){
  if(!signal.aborted)attachVideo(el,state,source)
 }
}
function loadVideo(el,auto=true,pos=0){
 const v=$('.full',el.player)
 releaseVideo(el)
 if(auto)pauseOtherFilms(el)
 const state={source:mediaSrc(el.dataset.id),controller:new AbortController(),auto,pos,objectURL:null}
 el.media=state
 $('.poster',el.player).hidden=true
 $('.loading',el.player).hidden=false
 $('.fallback',el.player)?.remove()
 v.poster=$('.poster img',el.player).src
 prepareVideo(el,state)
}
function centerStage(el){
 if(!cinema.open){
  const stage=$('.stage',el).getBoundingClientRect()
  const toolbar=$('.sticky').offsetHeight
  if(stage.bottom>innerHeight-14||stage.top<toolbar){
   const offset=Math.max(12,(innerHeight-toolbar-stage.height)/2)
   scrollBy({top:stage.top-toolbar-offset,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
 }
}
function start(el){
 centerStage(el)
 const v=$('.full',el.player)
 if(!el.media)loadVideo(el)
 else if(!v.hasAttribute('src'))el.media.auto=true
 else v.play().catch(()=>{})
}
function unload(){
 $$('.film',films).forEach(el=>{
   releaseVideo(el)
 })
}
function setField(key){
 if(!keys.includes(key)||field===key)return
 if(large)shrink()
 unload();field=key
 films.replaceChildren(...storiesFor(key).map(createFilm))
 updateSelection()
}
function scrollToEl(target,behavior='instant'){
 target.scrollIntoView({behavior,block:'start'})
}
function goToField(k,focusTab=true){
 if(field!==k||location.hash!==fieldHash(k))changeURL(fieldHash(k),true)
 setField(k)
 if(focusTab)$('#tab-'+k).focus({preventScroll:true})
 scrollToEl($('#demos'))
}
tabs.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-field]')
 if(b)goToField(b.dataset.field)
})
tabs.addEventListener('keydown',ev=>{
 const i=keys.indexOf(field),n=keys.length
 const k={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[ev.key]
 if(k===undefined)return
 ev.preventDefault()
 goToField(keys[k])
})
$('#nextField').onclick=ev=>goToField(ev.currentTarget.dataset.next)
function expand(el){
 if(large)return
 large=el
 const v=$('.full',el.player)
 const loaded=!!el.media,resume=!v.paused||v.ended
 if(loaded)v.pause()
 $('#cinemaTitle').textContent=find(el.dataset.id).model
 $('#screen').append(el.player)
 renderCues(el,cueBox)
 cinema.showModal()
 changeURL(filmHash(el.dataset.id))
 if(!loaded||resume)start(el)
}
function shrink(){
 if(!large)return
 const el=large
 const v=$('.full',el.player)
 const resume=!v.paused
 v.pause()
 $('.stage',el).append(el.player)
 large=null
 cueBox.replaceChildren()
 if(cinema.open)cinema.close()
 if(resume)v.play().catch(()=>{})
 if(el.isConnected){
  const b=el.getBoundingClientRect()
  if(b.bottom<100||b.top>innerHeight*.8)scrollToEl(el)
  $('.expand',el).focus({preventScroll:true})
 }
}
function directoryOpen(){
 pauseOtherFilms(null)
 directory.showModal()
 directory.scrollTop=0
}
$('#indexButton').onclick=directoryOpen
$$('[data-index]').forEach(btn=>btn.onclick=directoryOpen)
$$('dialog').forEach(d=>{
 const close=()=>d===cinema?shrink():d.close()
 $('.close',d).onclick=close
 d.oncancel=e=>{e.preventDefault();close()}
 d.onclick=e=>{
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
 }
})
function navigateToFilm(f,focus=false){
 setField(f.field)
 const el=filmEl(f.id)
 scrollToEl(el)
 if(focus)$('.poster',el).hidden?$('.full',el.player).focus({preventScroll:true}):$('.poster',el).focus({preventScroll:true})
}
$('#toc').onclick=ev=>{
 const a=ev.target.closest('.toc-link')
 if(!a||ev.ctrlKey||ev.metaKey||ev.altKey||ev.shiftKey)return
 ev.preventDefault()
 directory.close()
 changeURL(a.hash,true)
 navigateToFilm(find(a.hash.split('/')[1]),true)
}
async function share(el){
 const u=urlFor(filmHash(el.dataset.id)).href
 let ok=false
 try{await navigator.clipboard.writeText(u);ok=true}catch{
  const input=document.createElement('textarea')
  input.style.cssText='position:fixed;opacity:0;top:0;left:0'
  input.value=u
  document.body.append(input)
  input.select()
  try{ok=document.execCommand('copy')}catch{}
  input.remove()
  if(!ok)prompt(t('Copy this link','复制链接'),u)
 }
 if(ok){
  const b=$('.share span',el)
  b.textContent=t('Copied','已复制')
  clearTimeout(el.timer)
  el.timer=setTimeout(()=>b.textContent=t('Copy link','复制链接'),1800)
 }
}
function toggleLanguage(){
 const el=large||$$('.film').find(e=>e.getBoundingClientRect().bottom>90)
 const y=el?.getBoundingClientRect().top
 lang=t('zh','en')
 updateText()
 changeURL(location.hash)
 $$('.film',films).forEach(el=>{
  const v=$('.full',el.player)
  if(el.media){
   const pending=!v.hasAttribute('src')||v.readyState===0
   loadVideo(el,pending?el.media.auto:!v.paused,pending?el.media.pos:v.currentTime)
  }
 })
 if(el&&y<=115&&!large)scrollBy({top:el.getBoundingClientRect().top-y,behavior:'instant'})
}
$$('[data-lang]').forEach(btn=>btn.onclick=toggleLanguage)
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const menu=$('.chapters[open]')
 if(menu){
  menu.open=false
  $('summary',menu).focus({preventScroll:true})
 }
})
document.addEventListener('click',e=>{
 for(const menu of $$('.chapters[open]')){
  if(!menu.contains(e.target))menu.open=false
 }
 if(e.target.closest('a[href="#top"]'))pauseOtherFilms(null)
})
function route(){
 if(large)shrink()
 if(directory.open)directory.close()
 const hash=location.hash
 const f=hash.startsWith('#demo/')?find(fieldAtURL()):null
 if(f)navigateToFilm(f)
 else if(hash.startsWith('#demos/')&&keys.includes(fieldAtURL())){
  setField(fieldAtURL())
  scrollToEl($('#demos'))
 }else{
  if(!field)setField(keys[0])
  if(/^#demos?\//.test(hash)||hash==='#results'||hash==='#about'){
   changeURL('#demos')
   scrollToEl($(location.hash))
  }
 }
 if(readLanguage()!==lang)changeURL(location.hash)
 title()
}
window.addEventListener('hashchange',route)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseOtherFilms(null)})
updateText()
route()
const firstHash=location.hash
document.fonts.ready.then(()=>{
 if(firstHash===location.hash && /^#demos?\//.test(firstHash) && !large && !directory.open)route()
})
