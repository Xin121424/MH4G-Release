const version='v1.1.2r5',root=self.registration.scope,key='hunter-direct:'+root+':',cacheName=key+"a2c88b73927bdf98";
const url=n=>new URL(n,root).href;
const items={"app.html": "aa69fb12397d5a313f1d8404fed098493ecc069a578c7edc7f9d7ad77825775a", "apple-touch-icon-180x180.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon-precomposed.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "client.js": "df41143599c8302ea0bbb21eef04e0694872fe0df56e8b564ccb74ef90126ad5", "data.js": "2830e31e67405a061afc7851e304bb55fe5dfa4cba994401bb6b6a5f51e5d162", "icon-192.png": "29e9b43318c9fc17bec979fee984c499eaa70c0afd8768fa45ee02853877bab5", "icon-512.png": "a8676e5756ed38de919e3a1ef8cd1e8558ac8ce061fc5b11c31a507bbfb20f14", "index.html": "3e544e853a8590b6355264c81a6132e0fc10b5163d7de9281a1a27bfb47343a3", "index.json": "ae10077917788340a4c4425ad95ee553b5459c4e2f05f61be6f8ea6e79ff25bb", "jsQR.js": "bc40c8a15196236b2314db0856f72ca0b49980cd5413b8c852a7349f5fee0859", "manifest.webmanifest": "eee7e9340c8885428389af650956badd2bb383a1ff6d0e7cc12e657c9045ed8a", "pack-0528afdeffce5c3aa860.bin": "0528afdeffce5c3aa860db279377f61ead7827df315520e981a60cff4a17a30c", "pack-0c79f529af4d90ebb84d.bin": "0c79f529af4d90ebb84df1c27f6c579f8369b90ce27ffe42bb0867dc71b8d2c2", "pack-1434b5d6cfabb2aeb795.bin": "1434b5d6cfabb2aeb79555e0eece13768d336a316d747894d1624b95e367d1ef", "pack-1f1edf924e39e40c9159.bin": "1f1edf924e39e40c9159ea378607987dd74e8c609856b51832dde951ff524966", "pack-405cb1c49ad0d45bac18.bin": "405cb1c49ad0d45bac18c7858db86a96487a4dc92de9bc96ab5d2c82f3b154b7", "pack-4e431f573387aaf94cc1.bin": "4e431f573387aaf94cc19d9ead9e1c6455cc9cb8444caa391d68598a272beb8b", "pack-64838ec22712986b81da.bin": "64838ec22712986b81da7ed8686d39bfb90ad80d6dc662f2a1e8eee9e9711d4f", "pack-73587e99a305ed48b45e.bin": "73587e99a305ed48b45e8ae121e5b2a07c9687d477b9533e37b929ad13cbc59f", "pack-77a69690504472ef9151.bin": "77a69690504472ef915109224e01185869ec588065ec01a25d49d0e1bc11fa19", "pack-99972c189669e79ded9f.bin": "99972c189669e79ded9f02800b4a1d8d753514005e8d92ffba36f9d343993121", "pack-a600eb6a6923531ecefc.bin": "a600eb6a6923531ecefc07626f704f11c0ffd6a006f823ff5fa159d2fdd964c7", "pack-a754de8fa7babb48471f.bin": "a754de8fa7babb48471f94f8d785c8bfc2df54cb28db8100e263fbc814b30c0d", "pack-b524e6f6a3a923e192c6.bin": "b524e6f6a3a923e192c6fca5dda3a86bff16e6137cc4faed2024d338695d5fb7", "pack-b8261c656b040422e186.bin": "b8261c656b040422e186624c842f849925fa8063cf8b7a80895e58e480438728", "pack-b8cd4acea915992ecedd.bin": "b8cd4acea915992ecedd7bec408fd1cea7ee07e3f96d6a79c2d4b881f6db33e0", "pack-cbc3e82942882f3a5ee3.bin": "cbc3e82942882f3a5ee319c08f93b9d7091641264b6f2ec48155c691c78f2780", "pack-d79635a3f7409202541a.bin": "d79635a3f7409202541a5c335be616e29b9be09b1c61189ed8a972b7e7e4d38f", "pack-dbf73a40ba7bdab687b2.bin": "dbf73a40ba7bdab687b2ff3b2d9c07d41f26781917e903c2c8cfefbe4ceaded6", "qrcode.js": "18ae399f81182bc9de916e9c77b195df20cc58d6f2d55a62b085a299f1bf1780", "sim11.js": "c0399b06852c26109eb9ff32fc7cb0342b9b00042055c3ed1e9aa23dd1e049e6", "socket.js": "d7d35041ccdb9c0828a9570fcef4cad04ebaf35f7c627e26fa22070a42f8c255"};
async function preload(){
 const cache=await caches.open(cacheName);
 const previous=(await caches.keys()).find(n=>n.startsWith(key)&&n!==cacheName);
 const old=previous?await caches.open(previous):null;
 let count=0;
 async function store(name){
   const key=url(name);
   let res=old&&name.startsWith('pack-')?await old.match(key):null;
   if(!res)res=await fetch(key,{cache:'reload'});
   if(!res.ok)throw Error(name);
   const bytes=await res.arrayBuffer();
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
   if(hash!==items[name])throw Error('File mismatch '+name);
   await cache.put(key,new Response(bytes,{headers:{'content-type':res.headers.get('content-type')||'application/octet-stream'}}));
   const loaded=++count;
   for(const w of await clients.matchAll({includeUncontrolled:true}))if(w.url.startsWith(root))w.postMessage({progress:Math.round(loaded*100/Object.keys(items).length)});
 }
 const todo=Object.keys(items);
 async function next(){while(todo.length)await store(todo.shift())}
 await Promise.all([next(),next(),next()]);
}
self.oninstall=e=>e.waitUntil(preload());
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(key)&&k!==cacheName)await caches.delete(k);
 await clients.claim();
})());
self.onmessage=e=>{
 if(e.data==='APPLY')e.waitUntil(self.skipWaiting());
 if(e.data==='VERSION')e.ports[0].postMessage(version);
};
let index;
const blobs=new Map();
async function file(name){
 const cache=await caches.open(cacheName);
 if(Object.prototype.hasOwnProperty.call(items,name))return (await cache.match(url(name)))||fetch(url(name));
 if(!index)index=await (await cache.match(url('index.json'))).json();
 if(!Object.prototype.hasOwnProperty.call(index,name))return new Response('',{status:404});
 const [chunk,start,length]=index[name];
 if(!blobs.has(chunk)){
   const res=await cache.match(url(chunk));
   blobs.set(chunk,await res.blob());
   if(blobs.size>6)blobs.delete(blobs.keys().next().value)
 }
 const mime=name.endsWith('png')?'image/png':'image/webp';
 return new Response(blobs.get(chunk).slice(start,start+length,mime),{headers:{'Content-Type':mime}});
}
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;
 const name=e.request.url.slice(root.length).split(/[?#]/)[0];
 if(name==='sw.js')return;
 e.respondWith(file(!name||name==='index.html'?'app.html':name));
};
