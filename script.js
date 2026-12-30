const toggle=document.querySelector('.toggle');const nav=document.querySelector('nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());

/* Carrusel de atención: cinco imágenes, avance automático cada 5 segundos */
(()=>{
 const gallery=document.querySelector('#atencion .atencion-carousel');
 if(!gallery)return;
 const slides=[...gallery.querySelectorAll('.atencion-slide')];
 const dots=[...gallery.querySelectorAll('.atencion-dot')];
 if(slides.length!==5)return;
 let current=0;
 let timer=null;
 const show=(index)=>{
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{
   const active=i===current;
   slide.classList.toggle('is-active',active);
   slide.setAttribute('aria-hidden',String(!active));
  });
  dots.forEach((dot,i)=>{
   const active=i===current;
   dot.classList.toggle('is-active',active);
   if(active)dot.setAttribute('aria-current','true');
   else dot.removeAttribute('aria-current');
  });
 };
 const restart=()=>{
  if(timer!==null)window.clearInterval(timer);
  timer=window.setInterval(()=>show(current+1),5000);
 };
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);restart()}));
 show(0);
 restart();
})();