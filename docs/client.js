(()=>{

let reg,version='',refreshing=false;
const id=k=>document.getElementById(k);
const status=s=>{if(id('msg'))id('msg').textContent=s};
function announce(waiting){
 if(id('pwaUpdate'))return;
 const d=document.createElement('dialog');d.id='pwaUpdate';
 d.style.cssText='width:min(86vw,355px);border:0;border-radius:18px;padding:22px;background:#30243e;color:#fff7ea;font:16px/1.6 system-ui';
 d.innerHTML='<b>网页更新已就绪</b><p>刷新前请保存正在编辑的内容。本机收藏会保留。</p><button>稍后</button> <button>立即更新</button>';
 for(const b of d.querySelectorAll('button'))b.style.cssText='color:#211b31;border:0;padding:12px 18px;background:#ffda80;border-radius:10px;font:inherit;width:auto';
 d.querySelector('button').onclick=()=>d.close();
 d.onclose=()=>d.remove();
 d.lastElementChild.onclick=()=>{refreshing=true;waiting.postMessage('APPLY')};
 document.body.append(d);d.showModal();
}
function watch(sw){
 if(!sw)return;
 const ready=()=>{if(sw.state==='installed'&&navigator.serviceWorker.controller)announce(sw)};
 sw.addEventListener('statechange',ready);ready()
}
window.hunterPwaCheck=async()=>{
 try{
  if(!reg)throw Error();
  if(reg.waiting)return announce(reg.waiting);
  await reg.update();
  if(reg.waiting)return announce(reg.waiting);
  if(reg.installing){watch(reg.installing);return}
  alert('已是最新网页版本 · '+version+'。')
 }catch{alert('暂时无法检查更新。请确认网络后重试。')}
};
function label(){
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{
  version=e.data;window.hunterWebVersion=version;
  if(id('build'))id('build').textContent=version;
  const credits=id('credits')||id('app')?.firstElementChild?.shadowRoot?.querySelector('#credits');
  if(credits)credits.textContent='来源与鸣谢 · '+version;
  channel.port1.close()
 };
 navigator.serviceWorker.controller?.postMessage('VERSION',[channel.port2])
}
window.DexAlbum98={save(name,src){
 const str=atob(src.split(',')[1]),buf=Uint8Array.from(str,c=>c.charCodeAt(0));
 const file=new File([buf],name+'.png',{type:'image/png'});
 function download(){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
 if(navigator.canShare?.({files:[file]}))navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')download()});else download()
}};
addEventListener('load',async()=>{
 if(id('check'))id('check').onclick=window.hunterPwaCheck;
 if(!isSecureContext||!navigator.serviceWorker){status('请使用 Safari 打开 HTTPS 网页，无法直接打开本地文件。');return}
 const sw=navigator.serviceWorker;
 sw.addEventListener('controllerchange',()=>{if(refreshing)location.reload();else label()});
 try{
  reg=await sw.register('./sw.js',{updateViaCache:'none'});
  reg.onupdatefound=()=>watch(reg.installing);
  if(reg.waiting)announce(reg.waiting);
  if(reg.installing&&sw.controller)watch(reg.installing);
  await sw.ready;
  if(!sw.controller)await new Promise(resolve=>sw.addEventListener('controllerchange',resolve,{once:true}));
  label();addEventListener('hashchange',()=>setTimeout(label,150));
  if(navigator.onLine)reg.update().catch(()=>{})
 }catch{status('离线环境未就绪。请连接网络后重新打开。')}
});
})();
