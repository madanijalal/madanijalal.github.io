(function(){
var nav=document.getElementById('nav');
function onScroll(){nav.classList.toggle('scrolled',window.scrollY>20);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var loc=document.documentElement.lang==='ar'?'ar-MA':'fr-FR';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
function countUp(el){var t=parseInt(el.getAttribute('data-count'),10),plus=el.hasAttribute('data-plus')?'+':'';
if(reduce){el.textContent=t.toLocaleString(loc)+plus;return;}
var s=null,d=1600;function step(ts){if(!s)s=ts;var p=Math.min((ts-s)/d,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString(loc)+(p===1?plus:'');if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);co.unobserve(e.target);}});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el);});
var typed=document.getElementById('typed');
if(typed&&!reduce){var words=JSON.parse(typed.getAttribute('data-words')),wi=0,ci=words[0].length,del=true;
function tick(){if(del){ci--;if(ci<=0){del=false;wi=(wi+1)%words.length;}}else{ci++;if(ci>=words[wi].length){del=true;typed.textContent=words[wi];return setTimeout(tick,1800);}}
typed.textContent=words[wi].slice(0,Math.max(ci,0));setTimeout(tick,del?40:85);}
setTimeout(tick,2200);}
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('mousemove',function(ev){var r=c.getBoundingClientRect();c.style.setProperty('--x',(ev.clientX-r.left)+'px');c.style.setProperty('--y',(ev.clientY-r.top)+'px');});});
})();
(function(){var tabs=document.querySelectorAll('.tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');tabs.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b?'true':'false');});document.querySelectorAll('.pc').forEach(function(c){var s=f==='all'||c.getAttribute('data-cat')===f;c.classList.toggle('hide',!s);if(s)c.classList.add('in');});});});})();
