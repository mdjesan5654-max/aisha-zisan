
function makeHeart(){
  const heart=document.createElement('span');
  heart.className='floating-heart';
  heart.textContent=['♡','♥','💗','💕'][Math.floor(Math.random()*4)];
  heart.style.left=Math.random()*100+'vw';
  heart.style.fontSize=(16+Math.random()*20)+'px';
  heart.style.color=['#d94f83','#f48fb1','#e879a2'][Math.floor(Math.random()*3)];
  const seconds=5+Math.random()*4;
  heart.style.animationDuration=seconds+'s';
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),seconds*1000);
}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  setInterval(makeHeart,850);
}
function revealGift(){
  document.getElementById('giftText').style.display='block';
  for(let i=0;i<18;i++)setTimeout(makeHeart,i*80);
}
function openPhoto(src){
  document.getElementById('largePhoto').src=src;
  document.getElementById('lightbox').style.display='flex';
}
function closePhoto(){
  document.getElementById('lightbox').style.display='none';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePhoto()});


// Best-effort automatic music playback. Browsers may block audible autoplay.
function tryAutomaticMusic(){
  const audio=document.getElementById('loveSong');
  const note=document.getElementById('musicNote');
  if(!audio) return;
  audio.muted=false;
  const attempt=audio.play();
  if(attempt && typeof attempt.catch==='function'){
    attempt.then(()=>{
      if(note) note.textContent='গান চলছে ❤️';
    }).catch(()=>{
      if(note) note.textContent='ব্রাউজার শব্দসহ অটো-প্লে বন্ধ রেখেছে। এই সীমাবদ্ধতা ওয়েবসাইটের কোড দিয়ে জোর করে বদলানো যায় না।';
    });
  }
}
document.addEventListener('DOMContentLoaded',tryAutomaticMusic);
window.addEventListener('pageshow',tryAutomaticMusic);
