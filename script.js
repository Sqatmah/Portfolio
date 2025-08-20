// Theme toggle
const toggleBtn=document.getElementById('theme-toggle');
const body=document.body;
toggleBtn.addEventListener('click',()=>{body.classList.toggle('dark-theme');body.classList.toggle('light-theme');toggleBtn.textContent=body.classList.contains('dark-theme')?'☀️':'🌙';});

// Smooth scroll
document.querySelectorAll('nav a').forEach(link=>{link.addEventListener('click',e=>{e.preventDefault();document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});});});

// Scroll animations
const animatedElements=document.querySelectorAll('.fade-in,.slide-in-left,.slide-in-right');
const scrollAnimation=()=>{const triggerBottom=window.innerHeight*0.85;animatedElements.forEach(el=>{if(el.getBoundingClientRect().top<triggerBottom)el.classList.add('visible');});};
window.addEventListener('scroll',scrollAnimation);
window.addEventListener('load',scrollAnimation);

// Circular progress bars
const circles=document.querySelectorAll('.progress-circle');
circles.forEach(circle=>{const percent=circle.getAttribute('data-percent');const canvas=document.createElement('canvas');canvas.width=100;canvas.height=100;circle.appendChild(canvas);const ctx=canvas.getContext('2d');const radius=40,center=50;ctx.lineWidth=8;let current=0;function animateCircle(){ctx.clearRect(0,0,100,100);ctx.beginPath();ctx.arc(center,center,radius,0,2*Math.PI);ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.stroke();ctx.beginPath();ctx.arc(center,center,radius,-Math.PI/2,(Math.PI*2*current/100)-Math.PI/2);ctx.strokeStyle='#00f0ff';ctx.stroke();if(current<percent){current++;requestAnimationFrame(animateCircle);}}animateCircle();});
