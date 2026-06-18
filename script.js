
const msgs=[
'eh eh cuba lagi 😛',
'tak boleh tekan niii',
'hehe salah button tuuu',
'dah ii la tu, try tekan yg lain pulak'
];

function goPage(n,e){
burst(e);
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById('page'+n).classList.add('active');
}

function burst(e){
for(let i=0;i<18;i++){
const h=document.createElement('div');
h.className='heart';
h.innerHTML=Math.random()>0.5?'💖':'✨';
h.style.left=(e?.clientX||innerWidth/2)+(Math.random()*120-60)+'px';
h.style.top=(e?.clientY||innerHeight/2)+'px';
document.body.appendChild(h);
setTimeout(()=>h.remove(),4000);
}
}

const noBtn=document.getElementById('noBtn');
const msg=document.getElementById('escapeMsg');

function moveNo(){
const x=Math.random()*(window.innerWidth-150);
const y=Math.random()*(window.innerHeight-100);
noBtn.style.position='fixed';
noBtn.style.left=x+'px';
noBtn.style.top=y+'px';
msg.textContent=msgs[Math.floor(Math.random()*msgs.length)];
}

document.addEventListener('mousemove',(e)=>{
if(!document.getElementById('page3').classList.contains('active')) return;
const r=noBtn.getBoundingClientRect();
const dx=e.clientX-(r.left+r.width/2);
const dy=e.clientY-(r.top+r.height/2);
if(Math.sqrt(dx*dx+dy*dy)<120) moveNo();
});

noBtn.addEventListener('touchstart',(e)=>{
e.preventDefault();
moveNo();
});

function yesLove(e){
burst(e);
document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
document.getElementById('finalPage').classList.add('active');

setInterval(()=>{
const h=document.createElement('div');
h.className='heart';
h.innerHTML=['💖','💕','✨','💗'][Math.floor(Math.random()*4)];
h.style.left=Math.random()*innerWidth+'px';
h.style.top='-30px';
document.body.appendChild(h);
setTimeout(()=>h.remove(),5000);
},120);
}

function restartSite(){location.reload();}

setInterval(()=>{
const h=document.createElement('div');
h.className='bg-heart';
h.innerHTML='💖';
h.style.left=Math.random()*100+'vw';
h.style.fontSize=(15+Math.random()*20)+'px';
document.body.appendChild(h);
setTimeout(()=>h.remove(),10000);
},500);
