const version='v1.1.5',root=self.registration.scope,key='hunter-direct:'+root+':',cacheName=key+"805af046cffedb1a50ab997c";
const url=n=>new URL(n,root).href;
const items={"app.html": "27afeb48a1472050e8964c57ab5d28d1d5666931ca7a2de0f320d881c7a878c8", "apple-touch-icon-180x180.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon-precomposed.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "client.js": "e751971c2a7db22987aac9f58061d73e52490c66d0c3152f6c869e9200b5d0ff", "data.js": "c12514c3d6c11fe5bfffd86f6f58a9513ff5f928e848ec898eb9957aaa99db6d", "icon-192.png": "29e9b43318c9fc17bec979fee984c499eaa70c0afd8768fa45ee02853877bab5", "icon-512.png": "a8676e5756ed38de919e3a1ef8cd1e8558ac8ce061fc5b11c31a507bbfb20f14", "index.html": "3e544e853a8590b6355264c81a6132e0fc10b5163d7de9281a1a27bfb47343a3", "index.json": "dcba736683fb82c4666ba60c927e2e4f809666495e4df08785f77e14bf7f21b9", "jsQR.js": "bc40c8a15196236b2314db0856f72ca0b49980cd5413b8c852a7349f5fee0859", "manifest.webmanifest": "eee7e9340c8885428389af650956badd2bb383a1ff6d0e7cc12e657c9045ed8a", "pack-1434b5d6cfabb2aeb795.bin": "1434b5d6cfabb2aeb79555e0eece13768d336a316d747894d1624b95e367d1ef", "pack-1647e3ac1fc89f03f417.bin": "1647e3ac1fc89f03f417057cd929d19609b77ec2643fe5856d20bff9f7f374bb", "pack-23e19bd62e90862c6f94.bin": "23e19bd62e90862c6f9492dd6c63bb886dda80eead79cf860358147ed58e1dec", "pack-2416d484faf12543935c.bin": "2416d484faf12543935c94e45fbde5a5ee87be0b0acad85d659ec5245a3138e3", "pack-2b87d971d0aa573df238.bin": "2b87d971d0aa573df2389cc8b1df4f8ea0af3247487a22eac04c79e4c67bf8da", "pack-405cb1c49ad0d45bac18.bin": "405cb1c49ad0d45bac18c7858db86a96487a4dc92de9bc96ab5d2c82f3b154b7", "pack-47ff41b6781ffe7ab4de.bin": "47ff41b6781ffe7ab4de2b9cc8b1b5928b5dea60dabd728263b1deeb83ebf8da", "pack-64838ec22712986b81da.bin": "64838ec22712986b81da7ed8686d39bfb90ad80d6dc662f2a1e8eee9e9711d4f", "pack-65ed1239acaa77550b3a.bin": "65ed1239acaa77550b3a717459fdd4973aa5862668741eb095c5925b3985bf8d", "pack-a600eb6a6923531ecefc.bin": "a600eb6a6923531ecefc07626f704f11c0ffd6a006f823ff5fa159d2fdd964c7", "pack-a754de8fa7babb48471f.bin": "a754de8fa7babb48471f94f8d785c8bfc2df54cb28db8100e263fbc814b30c0d", "pack-b489153155ddb58dd74c.bin": "b489153155ddb58dd74c0cdfc317e75fe04f91e5ab9bef8a9ae37dc4125e70a2", "pack-b524e6f6a3a923e192c6.bin": "b524e6f6a3a923e192c6fca5dda3a86bff16e6137cc4faed2024d338695d5fb7", "pack-b8cd4acea915992ecedd.bin": "b8cd4acea915992ecedd7bec408fd1cea7ee07e3f96d6a79c2d4b881f6db33e0", "pack-bc6e8ec02f0f7671f71a.bin": "bc6e8ec02f0f7671f71ab2d20e72a0c676fadfeb02c1aad3eafe89f2e7859360", "pack-c959a535596ffd967f59.bin": "c959a535596ffd967f597842e598d518da1f2b0ee86155da0a29d3ae8b28313e", "pack-cbc3e82942882f3a5ee3.bin": "cbc3e82942882f3a5ee319c08f93b9d7091641264b6f2ec48155c691c78f2780", "pack-d79635a3f7409202541a.bin": "d79635a3f7409202541a5c335be616e29b9be09b1c61189ed8a972b7e7e4d38f", "pack-e94a97b15516c26685bf.bin": "e94a97b15516c26685bfa0d255e6529051c29a974b6de58eb25ca20ba5265047", "qrcode.js": "18ae399f81182bc9de916e9c77b195df20cc58d6f2d55a62b085a299f1bf1780", "sim11.js": "c0399b06852c26109eb9ff32fc7cb0342b9b00042055c3ed1e9aa23dd1e049e6", "socket.js": "d7d35041ccdb9c0828a9570fcef4cad04ebaf35f7c627e26fa22070a42f8c255"};
async function preload(){
 const cache=await caches.open(cacheName);
 const previous=(await caches.keys()).find(n=>n.startsWith(key)&&n!==cacheName);
 const old=previous?await caches.open(previous):null;
 let count=0;
 async function store(name){
   const key=url(name);
   let res=old?await old.match(key):null;
   let bytes;
   for(let attempt=0;attempt<2;attempt++){
     if(!res&&attempt===0)continue;
     if(attempt===1)res=await fetch(key,{cache:'reload'});
     if(!res.ok)throw Error(name);
     bytes=await res.arrayBuffer();
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
     if(hash===items[name])break;
     if(attempt===1)throw Error('File mismatch '+name);
   }
   await cache.put(key,new Response(bytes,{headers:{'content-type':res.headers.get('content-type')||'application/octet-stream'}}));
   const loaded=++count;
   for(const w of await clients.matchAll({includeUncontrolled:true}))if(w.url.startsWith(root))w.postMessage({progress:Math.round(loaded*100/Object.keys(items).length)});
 }
 const todo=Object.keys(items);
 async function next(){while(todo.length)await store(todo.shift())}
 const results=await Promise.allSettled([next(),next(),next()]);
 const error=results.find(r=>r.status==='rejected');
 if(error){await caches.delete(cacheName);throw error.reason}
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
