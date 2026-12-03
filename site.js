/* Nexus AI Lab - site behaviour */
(function(){
  var y=document.getElementById('y');if(y){y.textContent=new Date().getFullYear();}
  var m=document.querySelector('.menu'),l=document.querySelector('.links');
  if(m&&l){m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o?'true':'false');});}
  var path=location.pathname;if(path.slice(-1)==='/'){path+='index.html';}
  document.querySelectorAll('.links a').forEach(function(a){var h=a.getAttribute('href');if(h&&h!=='/'&&path.indexOf(h)!==-1){a.setAttribute('aria-current','page');}});
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var steps=[].slice.call(document.querySelectorAll('#steps li'));
  if(steps.length&&!reduce){var i=0;var run=function(){steps.forEach(function(s,k){s.classList.toggle('off',k>i);});i=(i+1)%(steps.length+2);};run();setInterval(run,1400);}
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(e){io.observe(e);});}
  else{els.forEach(function(e){e.classList.add('in');});}
})();
/* GoatCounter: privacy-friendly visitor stats, no cookies */
(function(){if(location.hostname!=="nexusai-lab.com")return;var s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.setAttribute("data-goatcounter","https://nexusailab.goatcounter.com/count");document.head.appendChild(s);})();
