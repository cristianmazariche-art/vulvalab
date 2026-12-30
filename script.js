const toggle=document.querySelector('.toggle');const nav=document.querySelector('nav');if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}document.querySelectorAll('#year').forEach(e=>e.textContent=new Date().getFullYear());

/* Carrusel de atención profesional: rotación automática cada 5 segundos */
(()=>{
 const gallery=document.querySelector('.atencion-carousel');
 if(!gallery)return;
 const slides=[...gallery.querySelectorAll('.atencion-slide')];
 const dots=[...gallery.querySelectorAll('.atencion-dot')];
 if(slides.length<2)return;
 let current=0;
 let timer;
 const show=(index)=>{
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===current));
  dots.forEach((dot,i)=>{
   dot.classList.toggle('is-active',i===current);
   if(i===current)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');
  });
 };
 const start=()=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=window.setInterval(()=>show(current+1),5000)};
 const restart=()=>{window.clearInterval(timer);start()};
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);restart()}));
 gallery.addEventListener('mouseenter',()=>window.clearInterval(timer));
 gallery.addEventListener('mouseleave',restart);
 gallery.addEventListener('focusin',()=>window.clearInterval(timer));
 gallery.addEventListener('focusout',restart);
 show(0);start();
})();
