(()=>{
const $=s=>document.querySelector(s);
const url='https://xiatianlaila.github.io/asoul-gacha/';
function load(src){
  return new Promise((resolve,reject)=>{
    const el=document.createElement('script');
    el.onload=resolve;el.onerror=reject;el.src='vendor/'+src;
    document.head.append(el);
  });
}
async function capture(){
  await Promise.all([
    window.html2canvas||load('html2canvas.min.js'),
    window.qrcode||load('qrcode.js'),
    location.protocol!=='file:'||window.offlineImages||load('offline-images.js')
  ]);
  return html2canvas($('#results'),{
    width:1920,height:1080,windowWidth:1920,windowHeight:1080,scale:1,logging:false,
    onclone(doc,stage){
      // Capture final card faces even during the reveal or on rotated phones.
      doc.body.replaceChildren(stage);
      const style=doc.createElement('style');
      style.textContent=`
        #results{display:block!important;width:1920px;height:1080px;position:absolute;inset:0;--accent:#ffe8b8}
        #results *,#results *:before,#results *:after{animation:none!important;transition:none!important}
        #results .result-actions,#results .gold-light,#results .gold-spark,#results .card:before,#results .result-stage:after{display:none!important}
        #results .result-stage{background:linear-gradient(#11131b,#302e33 58%,#70645c)}
        #results .result-inner{height:1080px;max-height:none;padding-bottom:140px}
        #results .cards.single{grid-template-columns:420px}
        #results .card{background:linear-gradient(135deg,transparent 45%,#ffffff16 45%,transparent 65%),linear-gradient(165deg,#141724 10%,var(--card-color) 135%)}
        #results .card img{object-fit:cover}
        #results .caption{line-height:44px}
      `;
      doc.head.append(style);
      for(const img of stage.querySelectorAll('img')){
        const src=window.offlineImages?.[img.getAttribute('src')];
        if(src)img.src=src;
      }
    }
  });
}
function compose(base,url,title){
  const canvas=document.createElement('canvas');
  canvas.width=1920;canvas.height=1080;
  const c=canvas.getContext('2d');
  c.drawImage(base,0,0);
  c.fillStyle='#13151ff5';c.fillRect(0,910,1920,170);
  c.fillStyle='#d3af74';c.fillRect(0,910,1920,2);
  c.font='bold 39px Georgia, serif';c.fillStyle='#ffe1a8';
  c.fillText('A-SOUL  ·  唤取',92,990);
  c.font='26px sans-serif';c.fillStyle='#e1e2eb';
  c.fillText(title+'   /   同人作品  仅供娱乐',92,1038);
  if(url){
    const qr=qrcode(0,'M');qr.addData(url);qr.make();
    const n=qr.getModuleCount(), size=Math.floor(156/(n+8));
    const x=1754-Math.floor(n*size/2),y=995-Math.floor(n*size/2);
    c.fillStyle='white';c.fillRect(x-4*size,y-4*size,(n+8)*size,(n+8)*size);
    c.fillStyle='#080911';
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(qr.isDark(i,j))c.fillRect(x+j*size,y+i*size,size,size);
    c.textAlign='right';c.font='25px sans-serif';c.fillStyle='#ffe1a8';c.fillText('扫码体验',1630,981);
    c.font='bold 32px Arial';c.fillStyle='#fff';c.fillText(url,1630,1031,1010);
  }
  return canvas;
}
let generation=0,blobUrl;
const dialog=$('#modal');
function release(){
  generation++;
  if(blobUrl)URL.revokeObjectURL(blobUrl);
  blobUrl=null;
}
dialog.addEventListener('close',()=>{if(!dialog.open)release()});
$('#shareResult').onclick=async()=>{
  release();
  const token=generation;
  const pool=$('#poolName').textContent;
  const title=pool+' · '+($('#resultSubtitle').hidden?($('#cards').children.length===10?'十连':'单抽'):'演出预览');
  $('#modalTitle').textContent='分享唤取结果';
  $('#modalBody').innerHTML=`<div class="share-panel">
    <img id="sharePreview" alt="本次唤取结果预览" hidden>
    <div id="shareStatus" role="status">正在生成结果图…</div>
    <div class="share-buttons"><button class="plain-btn" id="copyUrl" disabled>复制网址</button><a class="plain-btn gold" id="saveImage" hidden>保存图片</a><button id="sendImage" class="plain-btn gold" hidden>系统分享</button></div>
  </div>`;
  const status=$('#shareStatus'),save=$('#saveImage'),send=$('#sendImage'),copy=$('#copyUrl'),img=$('#sharePreview');

  dialog.showModal();

  try{
    const base=await capture();
    if(token!==generation)return;
      compose(base,url,title).toBlob(blob=>{
        if(generation!==token)return;
        if(!blob){status.textContent='生成失败，请重试';return}
        if(blobUrl)URL.revokeObjectURL(blobUrl);
        img.src=save.href=blobUrl=URL.createObjectURL(blob);
        save.download='A-SOUL-'+title+'.png';
        img.hidden=save.hidden=false;copy.disabled=false;
        status.textContent='网址和二维码已嵌入图片，可长按保存。';
        const file=new File([blob],save.download,{type:'image/png'});
        const data={files:[file],title:'A-SOUL · 唤取',text:[title,url].filter(Boolean).join(' ')};
        send.hidden=!(navigator.share&&navigator.canShare?.(data));
        send.onclick=async()=>{try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')status.textContent='系统分享不可用，请保存图片后发送。'}};
        copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);status.textContent='网址已复制'}catch{status.textContent=url;const range=document.createRange();range.selectNodeContents(status);getSelection().removeAllRanges();getSelection().addRange(range)}};
      },'image/png');

  }catch(e){status.textContent='无法生成结果图，请刷新后重试。';console.error(e)}
};
})();
