(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pick=a=>a[Math.floor(Math.random()*a.length)];
const names=['贝拉','嘉然','乃琳'];let stageScale=1;
const touchScreen=matchMedia('(any-pointer:coarse)');
function fitStage(){
  const app=$('#app'), box=document.body.getBoundingClientRect();
  const mobile=touchScreen.matches || navigator.maxTouchPoints>0;
  const sideways=mobile && box.height>box.width;
  const w=sideways?box.height:box.width, h=sideways?box.width:box.height;
  stageScale=Math.min(w/1920,h/1080);
  app.classList.toggle('touch-stage',mobile);
  app.style.setProperty('--rotation',sideways?'90deg':'0deg');
  app.style.setProperty('--stage-scale',stageScale);
  // Native dialogs live in the top layer, outside the transformed stage.
  app.style.setProperty('--center-x',(box.left+box.width/2)+'px');
  app.style.setProperty('--center-y',(box.top+box.height/2)+'px');
}
fitStage();
new ResizeObserver(fitStage).observe(document.body);
addEventListener('resize',fitStage);
touchScreen.addEventListener?.('change',fitStage);
const positions={circus:{size:[2048,1152],points:[[.30,.5692],[.84,.5992],[.56,.4992]]},winter:{size:[2048,1088],points:[[.28,.5368],[.48,.6168],[.68,.4768]]},myth:{size:[2048,1152],points:[[.35,.5192],[.50,.5992],[.65,.4692]]},weapon:{size:[4096,2304],points:[[.27,.4892],[.735,.4742],[.435,.4842]]},standard:{size:[4096,2304],points:[[.08,.5892],[.26,.6692],[.465,.3692],[.83,.715],[.59,.3992],[.875,.4392]]}};
const emblems=['bella','diana','eileen'];
function layoutTags(){const cfg=positions[selected.key];if(!cfg)return;const art=$('#art'),box={left:art.offsetLeft,top:art.offsetTop,width:art.offsetWidth,height:art.offsetHeight},base={left:0,top:0},[w,h]=cfg.size,scale=Math.min(box.width/w,box.height/h),iw=w*scale,ih=h*scale;art.style.setProperty('--art-pad-y',`${(box.height-ih)/2}px`);const tags=$$('.character-tag');tags.forEach((el,i)=>{const [x,y]=cfg.points[i];el.style.left=`${box.left-base.left+(box.width-iw)/2+x*iw}px`;el.style.top=`${box.top-base.top+(box.height-ih)/2+y*ih}px`;});}
function renderTags(p){const layer=$('#characterTags');layer.replaceChildren();$('#featuredLabel').hidden=!!positions[p.key];$('#app').classList.toggle('has-character-tags',!!positions[p.key]);if(!positions[p.key])return;p.cast.forEach((c,i)=>{const el=document.createElement('button');el.className='character-tag';el.setAttribute('aria-label',`${c.name}，${c.rarity===5?'五星限定角色':'四星角色'}，查看详情`);el.innerHTML=`<span class="character-emblem"><img src="assets/emblem-${(p.emblems||emblems)[i]}.svg" alt=""></span><span class="character-tag-body"><span class="character-tag-name">${c.name}${c.rarity===5?'<small>UP</small>':''}</span><span class="character-stars" aria-label="${c.rarity===5?'五星':'四星'}">${'<i></i>'.repeat(c.rarity)}</span></span>`;el.onclick=()=>modal(c.name,`
  <div class="character-detail" data-level="${c.rarity}">
    <img src="${c.image}" alt="${c.name}">
    <div class="profile-data">
      <div class="profile-rank"><strong>${c.rarity===5?'SSR':'SR'}</strong><span aria-label="${c.rarity}星">${'★'.repeat(c.rarity)}</span></div>
      <h3>角色信息</h3>
      <dl>
        <dt>角色类型</dt><dd>${c.rarity===5?'限定五星角色':'常驻四星角色'}</dd>
        <dt>所属卡池</dt><dd>${p.title}</dd>
        <dt>唤取类别</dt><dd>${p.tag}</dd>
      </dl>
    </div>
  </div>
  <div class="rules-note">免费模拟卡池 · 角色展示</div>`);layer.append(el)});layoutTags();}
window.addEventListener('resize',layoutTags);new ResizeObserver(layoutTags).observe($('#app'));
const fourCards=[['勇敢牛牛','four-niuniu'],['贝拉-经典','four-bella-classic','?v=4'],['嘉然-经典','four-diana-classic','?v=4'],['乃琳-经典','four-eileen-classic','?v=4'],['贝拉-睡衣','four-bella-pajama'],['嘉然-睡衣','four-diana-pajama'],['乃琳-睡衣','four-eileen-pajama']].map(([name,key,q])=>({name,rarity:4,image:`assets/${key}.webp${q||''}`}));
const mk=(key,title,english,tag,symbol,acts,items)=>({key,title,english,tag,symbol,acts,art:`assets/${key}.webp`,cast:names.map((name,i)=>({name,title,rarity:5,image:`assets/${key}-${i}.webp`})),four:[...items.map(([name,symbol])=>({name,symbol,rarity:4})),...fourCards]});
const pools=[mk('circus','好戏开场','CIRCUS ADVENTURE','角色活动唤取','✧',['序幕 · 幕布开启','幻术 · 票券入场','星光 · 幻梦汇聚','终幕 · 盛大登场'],[['魔术礼帽','♠'],['幻梦水晶','✵'],['纪念徽章','✷']]),mk('winter','冬日奇迹','WINTER MIRACLE','角色活动唤取','❄',['序幕 · 冬夜降临','雪光 · 冰晶飞舞','旋律 · 星雪共鸣','奇迹 · 冰雪绽放'],[['冰晶雪花','❄'],['冬夜铃音','♫'],['星雪挂饰','✧']]),mk('myth','山海经','SHANHAI LEGENDS','角色活动唤取','◇',['序幕 · 山海启卷','灵光 · 神符入阵','幻境 · 祥云汇聚','终幕 · 山海显现'],[['灵玉','◇'],['山海灵符','✥'],['祥瑞羽饰','❋']]),mk('weapon','此间共鸣','SOLO ECHO','角色活动唤取','✦',['序幕 · 舞台亮灯','前奏 · 声浪涌动','共鸣 · 星光合奏','终幕 · 此间共鸣'],[['星光琴弦','♫'],['共鸣水晶','◇'],['星芒麦克风','✦']]),Object.assign(mk('standard','有你有我','STARRY ARCHIVE','常驻唤取','✦',['序幕 · 星幕开启','星轨 · 轨迹交汇','光芒 · 星辉汇聚','终幕 · 珍藏显现'],[['收藏徽章','✷'],['星光水晶','✧'],['纪念唱片','♫']]),{label:'常驻',emblems:['soul','diana','ink','eileen','grass','bella'],cast:[{name:'一个魂',rarity:4,image:'assets/standard-0.webp'},{name:'嘉心糖',rarity:4,image:'assets/standard-1.webp'},{name:'小黑',rarity:4,image:'assets/standard-2.webp'},{name:'乃淇琳',rarity:4,image:'assets/standard-4.webp'},{name:'阿草',rarity:4,image:'assets/standard-3.webp'},{name:'贝极星',rarity:4,image:'assets/standard-5.webp'}]})];
const threeCards=[['千吨大锤','three-hammer'],['传奇平底锅','three-pan'],['番茄牛肉滑蛋汤','three-soup'],['中式甜汉堡','three-baozi']].map(([name,key])=>({name,rarity:3,weight:.375,image:`assets/${key}.webp`}));
const low=[{name:'星光碎片',symbol:'✧',rarity:3,weight:2},{name:'纪念碎片',symbol:'❖',rarity:3,weight:2},{name:'星辉收藏',symbol:'✦',rarity:3,weight:2},...threeCards];
const pickLow=()=>{let r=Math.random()*low.reduce((a,x)=>a+(x.weight||1),0);for(const x of low){r-=x.weight||1;if(r<0)return x}return low[0]};const storage='asoul-gacha-v2';let state={pool:'circus',pity:{},history:[]};try{const s=JSON.parse(localStorage.getItem(storage));if(s&&Array.isArray(s.history)&&s.pity&&typeof s.pity==='object')state=s}catch{};let selected=pools.find(p=>p.key===state.pool)||pools[0],active=false,pending=[],lastCount=1,previewMode=false,timers=[],raf=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{};updatePity()}
function currentPity(){const n=state.pity[selected.key];return Number.isInteger(n)&&n>=0&&n<90?n:0}function updatePity(){$('#pity').textContent=`${currentPity()} / 90`;$('#pityBar').style.width=`${currentPity()/90*100}%`}
function modal(title,html){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#modal').open)$('#modal').showModal()}
function switchPool(p){if(active)return;selected=p;state.pool=p.key;$('#app').dataset.theme=p.key;$('#art').style.backgroundImage=`url('${p.art}')`;$('#art').style.backgroundPosition='50% 50%';$('#artBackdrop').style.backgroundImage=`url('${p.art}')`;renderTags(p);$('#art').style.animation='none';void $('#art').offsetWidth;$('#art').style.animation='';$('#category').textContent=p.tag;$('#poolName').textContent=p.title;const castR=(p.cast[0]||{}).rarity||5;$('#featuredType').textContent=p.key==='standard'?'常驻阵容':'限定五星阵容';$('#featuredNames').textContent=p.cast.map(x=>x.name).join(' · ');$('#featuredStars').textContent='★'.repeat(castR)+(castR===5?'   UP':'');$$('.pool-card').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.key===p.key)));const ambient=$('#ambient');ambient.replaceChildren();for(let i=0;i<32;i++){let e=document.createElement('i');e.style.cssText=`--x:${20+Math.random()*80}%;--y:${Math.random()*100}%;--s:${p.key==='winter'?8+Math.random()*13:1+Math.random()*4}px;--d:${4+Math.random()*8}s;--delay:${-Math.random()*10}s`;if(p.key==='winter')e.textContent='❄';ambient.append(e)}save()}
pools.forEach(p=>{const b=document.createElement('button');b.className='pool-card';b.dataset.key=p.key;b.style.backgroundImage=`url('${p.art}')`;b.setAttribute('aria-selected','false');b.innerHTML=`<span class="tag">${p.label||'角色活动'}</span><strong>${p.title}</strong>`;b.onclick=()=>switchPool(p);$('#poolList').append(b)});
function draw(count){let arr=[],pity=currentPity();const p5=count===10?.08:.015;for(let i=0;i<count;i++){let roll=Math.random(),r=pity>=89||roll<p5?5:roll<p5+.135?4:3;if(count===10&&i===9&&r===3&&!arr.some(x=>x.rarity>=4))r=4;pity=r===5?0:pity+1;arr.push({...(r<4?pickLow():pick(r===5?selected.cast:selected.four)),pool:selected.key})}state.pity[selected.key]=pity;state.history=[...arr.map(c=>({name:c.name,rarity:c.rarity,pool:c.pool,time:new Date().toISOString()})).reverse(),...state.history].slice(0,300);save();return arr}
function help(){modal('唤取说明','<p>选择左侧卡池，再点击右下角唤取按钮，即可免费体验不同主题的抽卡演出。</p><p>好戏开场、冬日奇迹、山海经使用你提供的三张纪念海报。武器和常驻为界面示例。角色旁的独立五星铭牌可点击查看角色详情。五星演出预览不计入历史或保底。</p><p>本网页为非官方概念原型，不涉及充值、真实货币或奖品。</p>')}
function rules(){
  modal('唤取规则',`
    <div class="pool-rules">
      <div class="rules-pool">当前卡池 <strong>${selected.title}</strong></div>
      <h3>基础概率（单抽）</h3>
      <div class="rates">
        <div data-level="5">五星 <b>1.5%</b></div>
        <div data-level="4">四星 <b>13.5%</b></div>
        <div data-level="3">三星 <b>85%</b></div>
      </div>
      <h3>十连祝福</h3>
      <dl>
        <dt>星光加成</dt><dd>十连唤取中五星概率提升至 <strong>8%</strong>：双金约 <strong>15%</strong>，三金及以上约 <strong>4%</strong>。</dd>
      </dl>
      <h3>保底机制</h3>
      <dl>
        <dt>十连保底</dt><dd>每次十连至少获得 <strong>1 件四星或以上</strong>内容。</dd>
        <dt>五星保底</dt><dd>连续 89 次未获得五星，<strong>第 90 次必得五星</strong>。获得五星后重新计数。</dd>
        <dt>卡池独立</dt><dd>各卡池单独累计保底次数，切换卡池不会重置进度。</dd>
      </dl>
      <h3>唤取范围</h3>
      <dl>
        <dt data-level="5">五星</dt><dd>本卡池内所有五星内容的出现概率相同。</dd>
        <dt data-level="4">四星</dt><dd>仅从本卡池的示例四星内容中抽取。</dd>
      </dl>
      <div class="rules-note">本体验为免费模拟，以上均为非官方规则。历史记录和保底进度仅保存在当前浏览器。</div>
    </div>`);
}
function history(){
  const levels=[0,5,4,3];
  modal('历史唤取记录',`
    <div class="archive-tools">
      <select id="filter" aria-label="筛选卡池">
        <option value="all">全部卡池</option>
        ${pools.map(p=>`<option value="${p.key}">${p.title}</option>`).join('')}
      </select>
      <div role="group" aria-label="筛选星级">
        ${levels.map(r=>`<button data-level="${r}">${r?['','','','三星','四星','五星'][r]:'全部'} <small></small></button>`).join('')}
      </div>
    </div>
    <div class="archive-list" tabindex="0" aria-label="唤取明细">
      <table><thead><tr><th>获得内容</th><th>星级</th><th>所属卡池</th><th>唤取时间</th></tr></thead>
      <tbody id="historyRows"></tbody></table>
    </div>
    <div class="archive-foot"><span id="archiveCount" role="status"></span><span>仅保留最近 300 条记录</span></div>`);
  const filter=$('#filter'), body=$('#historyRows'), buttons=$$('.archive-tools button');
  filter.value=selected.key;
  let level=0;
  const fmt=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
  function render(){
    const poolRows=state.history.filter(c=>filter.value==='all'||c.pool===filter.value);
    const matches=(c,r)=>!r||Number(c.rarity)===r;
    buttons.forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(level===levels[i]));
      button.querySelector('small').textContent=poolRows.filter(c=>matches(c,levels[i])).length;
    });
    const rows=poolRows.filter(c=>matches(c,level));
    $('#archiveCount').textContent='共 '+rows.length+' 条记录';
    body.replaceChildren();
    $('.archive-list').scrollTop=0;
    if(!rows.length){
      const cell=body.insertRow().insertCell();
      cell.colSpan=4;
      cell.textContent=state.history.length?'当前筛选条件下暂无记录':'暂无唤取记录';
      return;
    }
    for(const c of rows){
      const row=body.insertRow(),pool=pools.find(p=>p.key===c.pool);
      const rarity=Number(c.rarity);
      row.dataset.level=rarity;
      row.insertCell().textContent=c.name;
      row.insertCell().textContent=[3,4,5].includes(rarity)?'★'.repeat(rarity):'—';
      row.insertCell().textContent=pool?.title||'—';
      row.insertCell().textContent=c.time&&Number.isFinite(Date.parse(c.time))?fmt.format(new Date(c.time)):'—';
    }
  }
  filter.onchange=render;
  buttons.forEach((button,i)=>button.onclick=()=>{level=levels[i];render()});
  render();
}
function particles(rarity,duration){
  const canvas=$('#particles'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const scale=Math.min(devicePixelRatio||1,2)*stageScale;
  canvas.width=1920*scale;
  canvas.height=1080*scale;
  ctx.setTransform(scale,0,0,scale,0,0);
  const color=getComputedStyle($('#performance')).getPropertyValue('--fx');
  const start=performance.now();
  const motes=Array.from({length:rarity===5?190:105},()=>({
    angle:Math.random()*Math.PI*2, radius:80+Math.random()*1140,
    size:1+Math.random()*4, speed:.4+Math.random()
  }));
  function frame(now){
    if(!active)return;
    const t=(now-start)/duration,burst=Math.max(0,(t-.59)/.41);
    ctx.clearRect(0,0,1920,1080);
    ctx.fillStyle=burst?color:'#fff0d4';
    for(const m of motes){
      const a=m.angle+t*m.speed*.42;
      const radius=m.radius*(1-Math.min(1,t/.59)**5)+burst*m.speed*1480;
      ctx.save();
      ctx.translate(960+Math.cos(a)*radius,540+Math.sin(a)*radius*.74);
      ctx.rotate(a);
      ctx.globalAlpha=Math.min(1,t*8,m.size*.19+burst)*(1-burst**4);
      ctx.fillRect(0,0,m.size*(1+burst*burst*17),m.size);
      ctx.restore();
    }
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
}
function start(count,preview=false){if(active)return;$('#results').hidden=true;previewMode=preview;if(!preview)lastCount=count;pending=preview?[{...pick(selected.cast)}]:draw(count);const r=Math.max(...pending.map(x=>x.rarity));active=true;const el=$('#performance');el.dataset.rarity=r;el.dataset.theme=selected.key;
  const duration={3:2450,4:3200,5:4100}[r];
  el.style.setProperty('--run',duration+'ms');
  el.style.setProperty('--poster','url("'+selected.art+'")');
  $('#showTitle').textContent=selected.title;
  const quantity=String(pending.length).padStart(2,'0');
  $('#tour').textContent=selected.english.replace(' ','\n');
  $('#quantity').textContent=quantity;
  $('#seat').textContent='AS-0'+(pools.indexOf(selected)+1)+'-'+quantity+'-000'+(state.history.length+1);
  $('.encore').textContent='✦ '.repeat(r).trim();
  if(reduced){finish();return}
  el.hidden=false;
  $('#skip').focus();
  particles(r,duration);
  timers.push(setTimeout(finish,duration));
}
function finish(){if(!active)return;active=false;timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf);$('#performance').hidden=true;
  const subtitle=$('#resultSubtitle');subtitle.hidden=!previewMode;subtitle.textContent=previewMode?`${selected.title} · ${(selected.cast[0]||{}).rarity===5?'五星':'四星'}演出预览 · 不计入记录`:'';$('#again').textContent=previewMode?'再次预览':`再次${lastCount===10?'十连':'唤取'}`;$('#results').dataset.theme=selected.key;$('#results').hidden=false;
  showDraw(pending.length===10 ? 0 : null);
}

function makeCard(c,i){
  let el=document.createElement('article');el.className='card';el.dataset.rarity=c.rarity;el.style.setProperty('--delay',`${i*.065}s`);el.innerHTML=`${c.image?`<img src="${c.image}" alt="${c.name}">`:`<div class="symbol">${c.symbol}</div>`}<span class="badge">${c.rarity===5?'SSR':c.rarity===4?'SR':'R'}</span><div class="caption"><span>${'★'.repeat(c.rarity)}</span>${c.name}</div>`;if(c.rarity===5){for(let s=0;s<5;s++){const sp=document.createElement('i');sp.className='gold-spark';sp.style.left=(6+Math.random()*88)+'%';sp.style.top=(15+Math.random()*65)+'%';sp.style.setProperty('--dx',(Math.random()*46-23).toFixed(0)+'px');sp.style.setProperty('--dur',(2.4+Math.random()*1.8).toFixed(2)+'s');sp.style.setProperty('--d',(Math.random()*2.6).toFixed(2)+'s');el.append(sp)}}
  if(c.rarity===5){
    const light=document.createElement('i');
    light.className='gold-light';
    light.setAttribute('aria-hidden','true');
    el.append(light);
  }
  return el;
}

let revealIndex=null;
const nextCard=$('#nextCard'), skipCards=$('#skipCards');
skipCards.onclick=()=>{
  if(revealIndex!==null)showDraw(null);
};
function showDraw(index){
  revealIndex=index;
  const revealing=index!==null;
  const grid=$('#cards'), progress=$('#drawProgress');
  $('#results').classList.toggle('revealing',revealing);
  $('.result-actions').hidden=revealing;
  progress.hidden=nextCard.hidden=skipCards.hidden=!revealing;
  grid.className='cards'+(revealing||pending.length===1?' single':'');
  if(!revealing){
    grid.replaceChildren(...pending.map(makeCard));
    $('#back').focus();
    return;
  }

  const card=pending[index], last=index===pending.length-1;
  const action=last?'查看全部':'继续揭晓';
  grid.replaceChildren(makeCard(card,0));
  progress.innerHTML='<b>'+String(index+1).padStart(2,'0')+' / '+pending.length+'</b>点击任意位置'+action;
  nextCard.setAttribute('aria-label',card.name+'，'+card.rarity+'星，'+action);
  nextCard.focus({preventScroll:true});
}
// Letterboxed windows also accept clicks outside the scaled stage.
document.addEventListener('click',e=>{
  if(revealIndex!==null && !$('#app').contains(e.target))nextCard.click();
});
nextCard.onclick=()=>{
  if(revealIndex===null)return;
  showDraw(revealIndex+1<pending.length ? revealIndex+1 : null);
};
nextCard.onkeydown=e=>{
  if(e.repeat || e.key==='Escape')e.preventDefault();
};

$$('.pull').forEach(b=>b.onclick=()=>start(Number(b.dataset.count)));$('#skip').onclick=finish;$('#back').onclick=()=>{$('#results').hidden=true;$('.pull').focus()};$('#again').onclick=()=>start(lastCount,previewMode);$('#preview').onclick=()=>start(1,true);$('#resourceInfo').onclick=()=>modal('抽卡资源','<p>星钻和唤取券为模拟展示资源。单抽和十连均可免费体验，不消耗资源。</p>');$('#details').onclick=help;$('#rules').onclick=rules;$('#history').onclick=history;$('#close').onclick=()=>$('#modal').close();document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)finish();else if(e.key==='Escape'&&revealIndex===null&&!$('#results').hidden&&!$('#modal').open)$('#results').hidden=true});switchPool(selected)})();
