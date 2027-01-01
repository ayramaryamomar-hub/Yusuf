/* ---------- the whole Quran, all 114 surahs: Mishary Rashid Alafasy, from QuranicAudio.com ---------- */
const YQB=window.YQ_BASE||'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/',YQC='yusuf-quran-v1',YQN=["Al-Fātihah", "Al-Baqarah", "Āl-‘Imrān", "An-Nisā’", "Al-Mā’idah", "Al-An‘ām", "Al-A‘rāf", "Al-Anfāl", "At-Tawbah", "Yūnus", "Hūd", "Yūsuf", "Ar-Ra‘d", "Ibrāhīm", "Al-Hijr", "An-Nahl", "Al-Isrā’", "Al-Kahf", "Maryam", "Tā-ha", "Al-Anbiyā’", "Al-Hajj", "Al-Mu’minūn", "An-Noor", "Al-Furqān", "Ash-Shu‘arā’", "An-Naml", "Al-Qasas", "Al-‘Ankabūt", "Ar-Rūm", "Luqmān", "As-Sajdah", "Al-Ahzāb", "Saba’", "Fātir", "Yā-Sīn", "As-Sāffāt", "Sād", "Az-Zumar", "Ghāfir", "Fussilat", "Ash-Shūra", "Az-Zukhruf", "Ad-Dukhān", "Al-Jāthiyah", "Al-Ahqāf", "Muhammad", "Al-Fat'h", "Al-Hujurāt", "Qāf", "Adh-Dhāriyāt", "At-Toor", "An-Najm", "Al-Qamar", "Ar-Rahmān", "Al-Wāqi‘ah", "Al-Hadīd", "Al-Mujādalah", "Al-Hashr", "Al-Mumtahanah", "As-Saff", "Al-Jumu‘ah", "Al-Munāfiqūn", "At-Taghābun", "At-Talāq", "At-Tahrīm", "Al-Mulk", "Al-Qalam", "Al-Hāqqah", "Al-Ma‘ārij", "Nūh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyāmah", "Al-Insān", "Al-Mursalāt", "An-Naba’", "An-Nāzi‘āt", "‘Abasa", "At-Takwīr", "Al-Infitār", "Al-Mutaffifīn", "Al-Inshiqāq", "Al-Burūj", "At-Tāriq", "Al-A‘lā", "Al-Ghāshiyah", "Al-Fajr", "Al-Balad", "Ash-Shams", "Al-Layl", "Ad-Duhā", "Ash-Sharh", "At-Teen", "Al-‘Alaq", "Al-Qadr", "Al-Bayyinah", "Az-Zalzalah", "Al-‘Ādiyāt", "Al-Qāri‘ah", "At-Takāthur", "Al-‘Asr", "Al-Humazah", "Al-Feel", "Quraysh", "Al-Mā‘ūn", "Al-Kawthar", "Al-Kāfirūn", "An-Nasr", "Al-Masad", "Al-Ikhlās", "Al-Falaq", "An-Nās"];
const YQ={a:null,n:0,url:'',kept:{},down:0,pc:0,msg:'',stop:false,timer:0,tm:0,last:0,want:0};
let yqS={n:1,pos:{}};try{yqS=Object.assign(yqS,JSON.parse(localStorage.getItem('yq')||'{}'))}catch(e){}
const yqSave=()=>{try{localStorage.setItem('yq',JSON.stringify(yqS))}catch(e){}},yqUrl=n=>YQB+String(n).padStart(3,'0')+'.mp3';
const yqT=s=>{s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
if('caches' in window)caches.open(YQC).then(c=>c.keys()).then(k=>{k.forEach(r=>{const m=r.url.match(/(\d{3})\.mp3/);if(m)YQ.kept[+m[1]]=1});yqDraw()}).catch(()=>{});
function yqSpot(){const a=YQ.a;if(a&&YQ.n&&a.currentTime>0){yqS.pos[YQ.n]=Math.floor(a.currentTime);yqSave()}}
function yqAudio(){if(YQ.a)return YQ.a;const a=YQ.a=new Audio();a.preload='metadata';
 a.addEventListener('loadedmetadata',()=>{const p=yqS.pos[YQ.n]||0;if(p>3&&p<a.duration-3)a.currentTime=p;yqTick()});
 a.addEventListener('timeupdate',()=>{yqTick();if(Date.now()-YQ.last>5000){YQ.last=Date.now();yqSpot()}});
 a.addEventListener('play',yqTick);a.addEventListener('pause',()=>{if(!a.ended)yqSpot();yqTick()});
 a.addEventListener('ended',()=>{yqS.pos[YQ.n]=0;yqSave();if(YQ.n<114)yqPlay(YQ.n+1);else yqTick()});
 a.addEventListener('error',()=>{if(!a.getAttribute('src'))return;YQ.msg=navigator.onLine?'This surah could not be opened. Please try again.':'No internet now. Surahs marked "On phone" still play.';yqDraw()});return a}
async function yqPlay(n,fresh){const a=yqAudio(),want=++YQ.want;if(window.yqHush)window.yqHush();
 YQ.msg='';if(YQ.n!==n||!a.getAttribute('src')||a.error){if(YQ.n&&YQ.n!==n&&!a.ended)yqSpot();a.pause();let u=yqUrl(n),b=null;if(YQ.kept[n])try{const r=await(await caches.open(YQC)).match(u);if(r)b=await r.blob()}catch(e){}
  if(want!==YQ.want)return;if(YQ.url)URL.revokeObjectURL(YQ.url);YQ.url=b?URL.createObjectURL(b):'';YQ.n=n;yqS.n=n;yqSave();a.src=YQ.url||u}
 a.play().catch(()=>{});
 if('mediaSession' in navigator)try{const m=navigator.mediaSession;m.metadata=new MediaMetadata({title:'Surah '+YQN[n-1],artist:'Mishary Rashid Alafasy'});m.setActionHandler('play',()=>a.play());m.setActionHandler('pause',()=>a.pause());m.setActionHandler('previoustrack',()=>YQ.n>1&&yqPlay(YQ.n-1));m.setActionHandler('nexttrack',()=>YQ.n<114&&yqPlay(YQ.n+1))}catch(e){}
 yqDraw()}
function yqTick(){const a=YQ.a,on=!!a&&!a.paused,t=document.getElementById('yqT'),r=document.getElementById('yqR'),b=document.getElementById('yqP'),d=a&&isFinite(a.duration)&&a.duration||0,c=a&&YQ.n?a.currentTime:yqS.pos[yqS.n]||0;
 if(t)t.textContent=yqT(c)+(d?' / '+yqT(d):'');if(r&&!r.matches(':active')){r.max=Math.floor(d)||1;r.value=d?Math.floor(c):0;r.disabled=!d}if(b)b.textContent=on?'❚❚ Pause':'▶ Play';
 document.querySelectorAll('[data-yqn]').forEach(e=>{const me=+e.dataset.yqn===YQ.n&&on;e.textContent=me?'❚❚':'▶'})}
async function yqKeep(list){if(YQ.down)return;YQ.stop=false;try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(e){}
 for(const n of list){if(YQ.kept[n])continue;if(YQ.stop)break;YQ.down=n;YQ.pc=0;YQ.msg='';yqDraw();try{const r=await fetch(yqUrl(n));if(!r.ok||!r.body)throw 0;const len=+r.headers.get('content-length')||0;
   try{const e=await navigator.storage.estimate();if(len&&e.quota-e.usage<len*1.1){YQ.msg='Your phone has no more space for the app. Surahs already kept are safe.';YQ.stop=true;r.body.cancel();break}}catch(e){}
   const rd=r.body.getReader(),p=[];let g=0;for(;;){const{done,value}=await rd.read();if(done)break;if(YQ.stop){rd.cancel();throw 1}p.push(value);g+=value.length;const k=len?Math.floor(g/len*100):0;if(k!==YQ.pc){YQ.pc=k;const s=document.getElementById('yqD');if(s)s.textContent=yqDown()}}
   if(len&&g!==len)throw 0;await(await caches.open(YQC)).put(yqUrl(n),new Response(new Blob(p,{type:'audio/mpeg'}),{headers:{'content-type':'audio/mpeg'}}));YQ.kept[n]=1}catch(e){YQ.msg=e===1?'Stopped. Surahs already kept are safe.':`Surah ${YQN[n-1]} did not finish. Check the internet and try again.`;break}}
 YQ.down=0;yqDraw()}
const yqDown=()=>`Keeping ${YQN[YQ.down-1]}: ${YQ.pc}%`;
async function yqDrop(n){try{await(await caches.open(YQC)).delete(yqUrl(n))}catch(e){}delete YQ.kept[n];yqDraw()}
function yqTimer(m){clearTimeout(YQ.timer);YQ.tm=m;if(m)YQ.timer=setTimeout(()=>{if(YQ.a)YQ.a.pause();YQ.tm=0;yqDraw()},m*60000);yqDraw()}
function yqInner(){const n=YQ.n||yqS.n,k=Object.keys(YQ.kept).length;return `<b>🎧 The whole Quran</b><p class="ns">All 114 surahs, recited by Mishary Rashid Alafasy. No YouTube needed.</p>
 <h3 style="margin:10px 0 0;font-size:24px">${n}. ${YQN[n-1]}</h3><div class="qrow"><button type="button" class="qbtn2 y" id="yqP" data-yq="toggle" style="min-width:120px">▶ Play</button><span id="yqT" style="font:700 18px Nunito,sans-serif"></span></div>
 <input type="range" id="yqR" min="0" max="1" value="0" aria-label="Move in the surah" style="width:100%;min-height:32px">
 <div class="qrow"><button type="button" class="qbtn2" data-yq="prev" ${n<2?'disabled':''}>Previous</button><button type="button" class="qbtn2" data-yq="next" ${n>113?'disabled':''}>Next</button><button type="button" class="qbtn2" data-yq="first">From the start</button></div>
 <div class="qrow"><span>Stop after</span>${[0,15,30,60].map(m=>`<button type="button" class="qbtn2${YQ.tm===m?' y':''}" data-yqtimer="${m}">${m?m+' min':'Off'}</button>`).join('')}</div>
 ${YQ.msg?`<p role="status"><b>${YQ.msg}</b></p>`:''}${YQ.down?`<div class="qrow"><b id="yqD">${yqDown()}</b><button type="button" class="qbtn2" data-yq="stop">Stop</button></div>`:''}
 <details id="yqL" ${YQ.open?'open':''}><summary style="min-height:44px;display:flex;align-items:center"><b>All surahs${k?` (${k} on phone)`:''}</b></summary><div id="yqB" style="max-height:420px;overflow:auto">${YQN.map((t,i)=>`<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid #ffffff2b"><button type="button" class="qbtn2${i+1===n?' y':''}" data-yqn="${i+1}" aria-label="Play ${t}" style="min-width:56px;padding:6px">▶</button><span style="flex:1">${i+1}. ${t}</span><button type="button" class="qbtn2" ${YQ.kept[i+1]?`data-yqdrop="${i+1}"`:`data-yqkeep="${i+1}"`} style="font-size:14px;padding:6px 12px">${YQ.kept[i+1]?'✓ On phone':'Keep'}</button></div>`).join('')}</div>
 <p class="ns">"Keep" saves a surah in the app, so it plays without internet. Tap "On phone" to remove it.</p><button type="button" class="qbtn2" data-yq="all">Keep the whole Quran (1.7 GB, use Wi-Fi)</button></details>`}
const yqSection=()=>{setTimeout(yqTick,0);return `<div class="qnote" id="yqBox">${yqInner()}</div>`};
function yqDraw(){const b=document.getElementById('yqBox');if(!b)return;const l=document.getElementById('yqB'),y=l?l.scrollTop:0;b.innerHTML=yqInner();const m=document.getElementById('yqB');if(m)m.scrollTop=y;yqTick()}
document.addEventListener('toggle',e=>{if(e.target.id==='yqL')YQ.open=e.target.open},true);
document.addEventListener('input',e=>{if(e.target.id==='yqR'&&YQ.a){YQ.a.currentTime=+e.target.value;yqSpot()}});
document.addEventListener('click',e=>{const t=e.target,g=s=>t.closest&&t.closest('['+s+']');if(YQ.a&&!YQ.a.paused&&(g('data-ql')||g('data-song')))YQ.a.pause();let b;
 if(b=g('data-yqn')){const n=+b.dataset.yqn;if(YQ.n===n&&YQ.a&&!YQ.a.paused)YQ.a.pause();else yqPlay(n);return}
 if(b=g('data-yqkeep')){yqKeep([+b.dataset.yqkeep]);return}if(b=g('data-yqdrop')){yqDrop(+b.dataset.yqdrop);return}if(b=g('data-yqtimer')){yqTimer(+b.dataset.yqtimer);return}
 if(b=g('data-yq')){const w=b.dataset.yq,n=YQ.n||yqS.n;if(w==='toggle'){if(YQ.a&&!YQ.a.paused)YQ.a.pause();else yqPlay(n)}else if(w==='prev')yqPlay(Math.max(1,n-1));else if(w==='next')yqPlay(Math.min(114,n+1));else if(w==='first'){yqS.pos[n]=0;if(YQ.a&&YQ.n===n)YQ.a.currentTime=0;yqPlay(n)}else if(w==='stop')YQ.stop=true;else if(w==='all')yqKeep(YQN.map((_,i)=>i+1))}});
window.addEventListener('pagehide',yqSpot);
