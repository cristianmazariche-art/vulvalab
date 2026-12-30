const toggle=document.querySelector('.toggle');const nav=document.querySelector('nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());

/* Carrusel de atención: avanza siempre cada cinco segundos */
(()=>{
 const gallery=document.querySelector('#atencion .atencion-carousel');
 if(!gallery)return;
 const slides=Array.from(gallery.querySelectorAll('.atencion-slide'));
 const dots=Array.from(gallery.querySelectorAll('.atencion-dot'));
 if(slides.length<2)return;
 let current=0;
 const show=(index)=>{
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{
   const active=i===current;
   slide.classList.toggle('is-active',active);
   slide.setAttribute('aria-hidden',active?'false':'true');
  });
  dots.forEach((dot,i)=>{
   const active=i===current;
   dot.classList.toggle('is-active',active);
   if(active)dot.setAttribute('aria-current','true');
   else dot.removeAttribute('aria-current');
  });
 };
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
 show(0);
 window.setInterval(()=>show(current+1),5000);
})();
