(function(){
function add(o,k,f){if(!o[k])Object.defineProperty(o,k,{value:f,writable:true,configurable:true})}
add(Array.prototype,'at',function(i){return this[i<0?this.length+i:i]})
add(Array.prototype,'flatMap',function(fn,t){return this.map(fn,t).flat()})
add(Object,'fromEntries',function(pairs){const o={};for(const [k,v] of pairs)Object.defineProperty(o,k,{value:v,writable:true,enumerable:true,configurable:true});return o})
add(String.prototype,'replaceAll',function(s,r){return typeof s==='string'?this.split(s).join(r):this.replace(s,r)})
add(String.prototype,'matchAll',function*(rx){const re=new RegExp(rx.source,rx.flags);let m;while((m=re.exec(this))){yield m;if(!m[0].length)re.lastIndex++}})
add(Element.prototype,'replaceChildren',function(...nodes){this.textContent='';this.append(...nodes)})
if(window.parent!==window&&window.parent.hmStore){window.hmStore=window.parent.hmStore;return}
let disk
try{disk=window.localStorage;disk.getItem('fav')}catch{disk=null}
const memory=new Map(),bad=new Set()
function get(k){
 if(memory.has(k))return memory.get(k)
 try{
 const s=disk&&disk.getItem(k)
 if(s!=null&&['mealFavorites122','fav','kit','book42','charm42','gems43','current98','books98'].includes(k)){
 const v=JSON.parse(s)
 if(['mealFavorites122','fav','book42','books98'].includes(k)?!Array.isArray(v):!v||typeof v!=='object')throw Error(k)
 }
 return s
 }catch{bad.add(k);return null}
}
function set(k,v){v=String(v);if(disk&&!bad.has(k))try{disk.setItem(k,v);memory.delete(k);return}catch{}memory.set(k,v)}
window.hmStore=new Proxy({getItem:get,setItem:set,removeItem(k){memory.set(k,null);try{if(disk)disk.removeItem(k)}catch{}}},{get:(o,k)=>k in o?o[k]:get(k),set(o,k,v){set(k,v);return true}})
})();