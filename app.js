(function(){
var b=document.getElementById('burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('otw');b.classList.toggle('otw',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');});
m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('otw');b.classList.remove('otw');b.setAttribute('aria-expanded','false');});});
// przesuwanie myszą
document.querySelectorAll('.przesuw').forEach(function(el){
 var x0=0,s0=0,ciag=false,ruch=0;
 el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ciag=true;ruch=0;x0=e.clientX;s0=el.scrollLeft;el.classList.add('ciag');});
 window.addEventListener('pointermove',function(e){if(!ciag)return;var d=e.clientX-x0;ruch=Math.max(ruch,Math.abs(d));el.scrollLeft=s0-d;});
 window.addEventListener('pointerup',function(){if(!ciag)return;ciag=false;el.classList.remove('ciag');});
 el.addEventListener('click',function(e){if(ruch>6){e.preventDefault();e.stopPropagation();}},true);
 el.addEventListener('dragstart',function(e){e.preventDefault();});
});
document.querySelectorAll('.strzalki button').forEach(function(bt){bt.addEventListener('click',function(){var el=document.getElementById(bt.dataset.cel);el.scrollBy({left:bt.dataset.kier*el.clientWidth*.8,behavior:'smooth'});});});
// linia osi czasu na całą szerokość przewijania
var os=document.querySelector('.os ol');if(os){var u=function(){os.style.setProperty('--szer',os.scrollWidth+'px');};u();window.addEventListener('resize',u);}
// pasek na telefonie po przewinięciu za przyciski hero
var p=document.getElementById('pasek-tel'),c=document.getElementById('hero-cta');
if('IntersectionObserver' in window&&p&&c){new IntersectionObserver(function(e){p.classList.toggle('widac',!e[0].isIntersecting&&e[0].boundingClientRect.top<0);}).observe(c);}
// aktywna pozycja menu
var linki=[].slice.call(m.querySelectorAll('a'));
var sek=linki.map(function(a){return document.querySelector(a.getAttribute('href'));});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var i=sek.indexOf(e.target);if(i<0&&e.target.id==='zdrowie')i=sek.indexOf(document.getElementById('psy'));if(i>=0)linki.forEach(function(a,j){a.classList.toggle('akt',j===i);});}});},{rootMargin:'-45% 0px -50% 0px'});sek.forEach(function(s){if(s)io.observe(s);});}
// mapa po kliknięciu
var pm=document.getElementById('pokaz-mape');
pm&&pm.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.google.com/maps?q=Bielawy+29,+88-430+Janowiec+Wielkopolski&output=embed';f.title='Mapa dojazdu do hodowli';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';var d=document.getElementById('mapa');d.innerHTML='';d.classList.add('ok');d.appendChild(f);});
// formularz pokazowy
var f=document.getElementById('formularz');
f&&f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('komunikat').style.display='block';});
})();
