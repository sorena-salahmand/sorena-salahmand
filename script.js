(function(){
  var nav=document.getElementById('nav');
  var onScroll=function(){nav.classList.toggle('scrolled',window.scrollY>10)};
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  var menu=document.querySelector('.menu'),links=document.getElementById('links');
  menu.addEventListener('click',function(){
    var open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open);
  });
  links.addEventListener('click',function(e){
    if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  });

  document.querySelectorAll('.card button').forEach(function(b){
    b.addEventListener('click',function(){
      var c=b.parentElement,o=c.classList.toggle('open');b.setAttribute('aria-expanded',o);
    });
  });

  if('IntersectionObserver' in window){
    var map={};document.querySelectorAll('.links a').forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting&&map[e.target.id]){
          Object.keys(map).forEach(function(k){map[k].classList.remove('on')});
          map[e.target.id].classList.add('on');
        }
      });
    },{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('main section[id]').forEach(function(s){io.observe(s)});
  }

  var g=document.getElementById('dots'),NS='http://www.w3.org/2000/svg',n=0;
  for(var i=0;i<26;i++){
    var c=document.createElementNS(NS,'circle'),r=10+((i*7)%5)*7;
    c.setAttribute('cx',60+((i*137)%480));c.setAttribute('cy',60+((i*89)%480));
    c.setAttribute('r',r);c.setAttribute('fill',i%4===0?'url(#np)':'none');
    if(i%4){c.setAttribute('stroke','#C5CCD8');c.setAttribute('stroke-opacity','.35')}
    c.style.setProperty('--d',(6+(i%5)*2)+'s');
    c.style.setProperty('--x',((i%3)-1)*14+'px');c.style.setProperty('--y',((i%4)-1.5)*10+'px');
    g.appendChild(c);
  }
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
