const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [], w = 0, h = 0;
function resizeCanvas(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth; h = window.innerHeight;
  canvas.width = w*dpr; canvas.height = h*dpr;
  canvas.style.width = w+'px'; canvas.style.height = h+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  stars = Array.from({length: Math.min(150, Math.floor(w*h/6500))}, () => ({
    x:Math.random()*w, y:Math.random()*h, r:Math.random()*1.4+.2,
    a:Math.random()*.7+.15, speed:Math.random()*.006+.002, phase:Math.random()*6
  }));
}
function drawStars(t=0){
  ctx.clearRect(0,0,w,h);
  for(const s of stars){
    const alpha = s.a*(.65+.35*Math.sin(t*s.speed+s.phase));
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(155,220,255,${alpha})`;ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener('resize',resizeCanvas);resizeCanvas();requestAnimationFrame(drawStars);

const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message){
  toast.textContent=message;toast.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);
}
function launchConfetti(count=130){
  const colors=['#48c8ff','#9af0ff','#ffd66f','#ffffff','#ff86d7','#8d8cff'];
  for(let i=0;i<count;i++){
    const p=document.createElement('i');p.className='confetti';
    p.style.left=Math.random()*100+'vw';p.style.background=colors[Math.floor(Math.random()*colors.length)];
    p.style.borderRadius=Math.random()>.5?'50%':'2px';
    p.style.setProperty('--drift',`${(Math.random()-.5)*260}px`);
    p.style.animationDuration=(Math.random()*2.2+2.2)+'s';
    p.style.animationDelay=(Math.random()*.7)+'s';
    document.body.appendChild(p);setTimeout(()=>p.remove(),5500);
  }
}
document.getElementById('fireworksBtn').addEventListener('click',()=>{
  launchConfetti(95);showToast('🎆 Birthday mode activated!');
});
document.getElementById('surpriseBtn').addEventListener('click',()=>{
  const result=document.getElementById('surpriseResult');
  result.classList.remove('show');void result.offsetWidth;result.classList.add('show');
  launchConfetti(180);showToast('🎁 Surprise unlocked for Rahul!');
});

// Optional browser-generated ambient tones. Audio starts only after the user presses the sound button.
let audioCtx=null, oscillator=null, gain=null, soundOn=false, soundTimer=null;
const soundBtn=document.getElementById('soundBtn');
soundBtn.addEventListener('click',()=>{
  if(!soundOn){
    try{
      audioCtx=new (window.AudioContext||window.webkitAudioContext)();
      oscillator=audioCtx.createOscillator();gain=audioCtx.createGain();
      oscillator.type='sine';oscillator.frequency.value=174.61;gain.gain.value=.018;
      oscillator.connect(gain);gain.connect(audioCtx.destination);oscillator.start();
      soundOn=true;soundBtn.innerHTML='♫ <span>Sound On</span>';showToast('♫ Soft ambience enabled');
    }catch(e){showToast('Sound is not supported in this browser.')}
  }else{
    if(oscillator){oscillator.stop();oscillator=null}
    if(audioCtx){audioCtx.close();audioCtx=null}
    soundOn=false;soundBtn.innerHTML='♫ <span>Sound</span>';showToast('Sound turned off');
  }
});
