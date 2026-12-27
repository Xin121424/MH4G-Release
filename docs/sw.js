const version='v1.2.6',root=self.registration.scope,key='hunter-direct:'+root+':',cacheName=key+"f4db95de693b9b66f959738b";
const url=n=>new URL(n,root).href;
const items={"app.html": "b8afa91fd9970b98b0a0f142b62b19e1b6b162ad0d0de582335473d7bb061e58", "apple-touch-icon-180x180.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon-precomposed.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "apple-touch-icon.png": "9ecdb8e21979244e064b63fafe9af20c47c2aad3806acb3ca4c70611ba0f1ed6", "client.js": "30b05909ebd47dfcdb6a8c879b27e52a2003719958babb816540383372531f19", "compat.js": "b9583586455b9b20c90f53cd3f6cf4023323940f0808908878308c02f2653e05", "content122.js": "e7478dc624d1ae840ed21b333294bf6de13139c79645a8bb743eb776a957a1de", "data.js": "fc42094551efd4713952c24867a7cbd6db9026267885b0bc8a3e0f3b7c51f216", "features122.js": "84d249567291a86cec7def218a6f77d54c04d2e15db8dd5885ddf130a45a6312", "icon-192.png": "29e9b43318c9fc17bec979fee984c499eaa70c0afd8768fa45ee02853877bab5", "icon-512.png": "a8676e5756ed38de919e3a1ef8cd1e8558ac8ce061fc5b11c31a507bbfb20f14", "index.html": "3e544e853a8590b6355264c81a6132e0fc10b5163d7de9281a1a27bfb47343a3", "index.json": "a8333aa209c8380409ee1078c2b2f0c30cb8b6a68269024f02097677d1a912dc", "jsQR.js": "bc40c8a15196236b2314db0856f72ca0b49980cd5413b8c852a7349f5fee0859", "lens122.js": "fb3f8fa4a62d207f36310f90d41fe91cf6b3859e66a189f5e47d669f93db406f", "manifest.webmanifest": "eee7e9340c8885428389af650956badd2bb383a1ff6d0e7cc12e657c9045ed8a", "meal122.js": "d796cebd19a5e26ff5b2bd658868429253953ea04b3e940f3901e61906dc7e22", "pack-1434b5d6cfabb2aeb795.bin": "1434b5d6cfabb2aeb79555e0eece13768d336a316d747894d1624b95e367d1ef", "pack-2d3ea1c8b20c63f3dd37.bin": "2d3ea1c8b20c63f3dd37a6e5330e88f5bc3f4c128e292e704bcec206f988e507", "pack-3052a06024554c401b09.bin": "3052a06024554c401b09423b13317e4b9602cde3470af889523a5698f3775d26", "pack-405cb1c49ad0d45bac18.bin": "405cb1c49ad0d45bac18c7858db86a96487a4dc92de9bc96ab5d2c82f3b154b7", "pack-4e6df473cb7e3f63b111.bin": "4e6df473cb7e3f63b1118e2ee45e30650cfb950099b2042643ae37a2639d559b", "pack-64838ec22712986b81da.bin": "64838ec22712986b81da7ed8686d39bfb90ad80d6dc662f2a1e8eee9e9711d4f", "pack-717697d95823c533ad8a.bin": "717697d95823c533ad8a7e71863bf0aa28888a4568994f60bd0d1f0ecef6ed48", "pack-85ee080034ef39804f49.bin": "85ee080034ef39804f49e1d9f5d5efda4b7381dbf71976cef955e91de1f3e81c", "pack-a264cb01bf15bf247b20.bin": "a264cb01bf15bf247b206fb4c9f96a1977c8937950d7b5d2e4988e061ec71832", "pack-a600eb6a6923531ecefc.bin": "a600eb6a6923531ecefc07626f704f11c0ffd6a006f823ff5fa159d2fdd964c7", "pack-a70f6a7a0f381caa9f66.bin": "a70f6a7a0f381caa9f66eafbc94b7eb6ea9a6bfa1bc7c2a2482222b266c32fdc", "pack-a754de8fa7babb48471f.bin": "a754de8fa7babb48471f94f8d785c8bfc2df54cb28db8100e263fbc814b30c0d", "pack-b524e6f6a3a923e192c6.bin": "b524e6f6a3a923e192c6fca5dda3a86bff16e6137cc4faed2024d338695d5fb7", "pack-b8cd4acea915992ecedd.bin": "b8cd4acea915992ecedd7bec408fd1cea7ee07e3f96d6a79c2d4b881f6db33e0", "pack-c9180f94ad7628d56261.bin": "c9180f94ad7628d5626179aa23a1b9e803e988ab6ed5f8fc7691846665048727", "pack-cbc3e82942882f3a5ee3.bin": "cbc3e82942882f3a5ee319c08f93b9d7091641264b6f2ec48155c691c78f2780", "pack-d79635a3f7409202541a.bin": "d79635a3f7409202541a5c335be616e29b9be09b1c61189ed8a972b7e7e4d38f", "pack-d8a7ea5daea38e0ddf62.bin": "d8a7ea5daea38e0ddf62ed881d5df2dca5ff46ce1b63657faf5281d606d93b87", "pack-eb785a8c96ab7ffabc5f.bin": "eb785a8c96ab7ffabc5fead9f8be53af987a9ff74353c8d68bf72325c27c03eb", "qrcode.js": "18ae399f81182bc9de916e9c77b195df20cc58d6f2d55a62b085a299f1bf1780", "sim11.js": "05d0e5aa908df2c72e649658ff57abd4aa569c85a21e6425035d7fa1b24ba2de", "socket.js": "52543677c8ffc02f9325352e7919be56e734921b775459172aaaf6cbcebdbb1e"};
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
