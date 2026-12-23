/* グリーンエース デモサイト 動き。読み込めないときや「動きを減らす」設定のときは、止まった状態で全部見える */
(function(){
var de=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,off=false;
try{off=localStorage.getItem('ga-still')==='1'}catch(e){}
window.gaStill=function(){try{localStorage.setItem('ga-still',off?'0':'1')}catch(e){}location.reload()};
var still=rm||off||!('IntersectionObserver' in window);
de.classList.add(still?'still':'mo');
var ease=function(t){return 1-Math.pow(1-t,3)},cl=function(v){return v<0?0:v>1?1:v};
function ready(f){var n=0,t=setInterval(function(){if(document.querySelector('.ga footer')&&document.querySelector('.ga h1')){clearInterval(t);f()}else if(++n>400){clearInterval(t);de.classList.remove('mo')}},25)}
var seen=false,root=null;try{seen=sessionStorage.getItem('ga-hero')==='1'}catch(e){}
function init(){
 root=document.querySelector('.ga main');
 var tg=document.querySelector('.ga .mot');if(tg&&!rm){tg.textContent=off?'動きをつける':'動きを止める';tg.onclick=window.gaStill}else if(tg)tg.style.display='none';
 if(still){build(true);return}
 try{reveal();ills();leaves();build(false);hero()}catch(e){de.classList.remove('mo');throw e}
}
ready(function(){
 init();
 // 保険:画面の中身が作り直されたら準備をやり直す。見えているのに現れていないものは出す
 setInterval(function(){
  var m=document.querySelector('.ga main');if(m&&m!==root&&document.querySelector('.ga footer')){init();return}
  if(still)return;
  document.querySelectorAll('[data-pic]:not([data-on]),[data-up]:not([data-on]),[data-item]:not([data-on]),[data-step]:not([data-on])').forEach(function(x){var b=(x.hasAttribute('data-pic')?x.parentElement:x).getBoundingClientRect();if(b.height&&b.top<innerHeight*.85)x.setAttribute('data-on','')});
 },350);
});
/* スクロールで現れる */
function reveal(){
 var on=function(t){t._ok=1;[t].concat(t._g||[]).forEach(function(x){x.setAttribute('data-on','')})};
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting&&e.boundingClientRect.bottom>0)return;io.unobserve(e.target);on(e.target)})},{threshold:.12,rootMargin:'0px 0px -7% 0px'});
 var pic=document.querySelectorAll('main .ph:not(.top .ph),main [data-picture-slot],.cta .ph');
 pic.forEach(function(p){if(p.closest('.top'))return;p.setAttribute('data-pic','');var h=p.parentElement;(h._g=h._g||[]).push(p);io.observe(h)});
 document.querySelectorAll('.sec .head,.duo .tx,.lad .it>div:last-child,.guide,.cta .tx').forEach(function(x){x.setAttribute('data-up','');io.observe(x)});
 document.querySelectorAll('.worry,.steps,.vs,.c3,.c4,.why,.chk,.qa,.t tbody,.ask,.jump,.near,.worr').forEach(function(g){[].forEach.call(g.children,function(x,i){if(x.closest('[data-up]')&&!g.matches('.why,.chk'))return;x.setAttribute(g.matches('.steps')?'data-step':'data-item','');x.style.setProperty('--d',(i%6)*.11+'s');io.observe(x)})});
}
/* お悩みの絵:見えている間だけ動かす */
function ills(){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('run',e.isIntersecting)})},{rootMargin:'60px'});
 document.querySelectorAll('.ill').forEach(function(x){
  if(x.classList.contains('rain')){for(var i=0;i<16;i++){var d=document.createElement('i');d.style.cssText='left:'+(6+i*5.7+(i%3))+'%;animation-delay:'+(-(i*37%100)/100*1.1)+'s;animation-duration:'+(.85+(i%4)*.12)+'s';x.appendChild(d)}}
  if(x.classList.contains('wall')){for(var j=0;j<7;j++){var c=document.createElement('i');c.style.cssText='left:'+(47+j*37%9)+'%;top:'+(38+j*7)+'%;animation-delay:'+(j*.13)+'s;--x:'+((j%2?1:-1)*(8+j*3))+'px';x.appendChild(c)}}
  io.observe(x)});
}
/* 葉っぱ */
function leaf(host,css,cls){var s=document.createElement('span');s.className='leaf '+(cls||'');s.style.cssText=css;s.innerHTML='<b></b>';host.appendChild(s);return s}
function leaves(){
 var o=document.querySelector('.leaves');if(o)o.remove();var h=document.createElement('div');h.className='leaves';h.setAttribute('aria-hidden','true');document.querySelector('.ga').appendChild(h);
 var n=innerWidth<821?4:9;for(var i=0;i<n;i++){var L=i%2;leaf(h,(L?'right:':'left:')+(i*1.7%6)+'%;--s:'+(14+i*5%13)+'px;--c:'+['#8fb46f','#6f9c57','#a9c48f','#d9a066'][i%4]+';--w:'+(L?-1:1)*(30+i*9)+'px;animation-duration:'+(11+i*1.7)+'s;animation-delay:'+(-i*2.6)+'s')}
}
/* 最初の画面:線画 → 水彩 */
function hero(){
 var pic=document.querySelector('.hero .pic');if(!pic)return;
 var hr=pic.closest('.hero'),img=pic.querySelector('img'),h1=hr.querySelector('h1');
 try{sessionStorage.setItem('ga-hero','1')}catch(e){}
 // 見出しを1文字ずつ
 h1.setAttribute('aria-label',h1.textContent);var k=0;[].slice.call(h1.childNodes).forEach(function(n){if(n.nodeType!==3)return;var w=document.createElement('span');w.setAttribute('aria-hidden','true');n.data.split('').forEach(function(c){var s=document.createElement('span');s.className='ch';s.textContent=c;s.style.setProperty('--d',(k++*.055)+'s');w.appendChild(s)});h1.replaceChild(w,n)});
 var show=function(){hr.classList.add('say')};
 var fin=function(){hr.classList.add('fin');show()};
 var guard=setTimeout(fin,7000);
 if(seen){fin();return}
 var ln=new Image();var go=function(){
  var W=img.clientWidth,H=img.clientHeight,r=Math.min(devicePixelRatio||1,1.5);if(!W||!ln.naturalWidth){fin();return}
  var mk=function(){var c=document.createElement('canvas');c.width=W*r;c.height=H*r;return c};
  var cv=mk(),x=cv.getContext('2d'),tm=mk(),t=tm.getContext('2d'),m1=mk(),p=m1.getContext('2d');cv.className='draw';cv.style.borderRadius=getComputedStyle(img).borderRadius;pic.appendChild(cv);
  var iw=img.naturalWidth,ih=img.naturalHeight,s=Math.max(W/iw,H/ih),dw=iw*s,dh=ih*s,ox=(W-dw)*.62,oy=(H-dh)*.5;
  // ペンの通り道(左下から右上へ、行ったり来たり)
  var B=H/7.5,path=[],n=9;for(var i=0;i<=n;i++){var y=H-(i/n)*H,a=i%2;for(var q=0;q<=26;q++){var f=q/26;if(a)f=1-f;path.push([f*W,y+Math.sin(q*1.9+i)*B*.35-(q/26)*(H/n)*.5])}}
  p.lineCap='round';p.lineJoin='round';p.lineWidth=B*1.75*r;p.strokeStyle='#000';
  // 絵の具のにじみ
  var rnd=function(i){var v=Math.sin(i*127.1+3.7)*43758.5;return v-Math.floor(v)};
  var bl=[];for(var b=0;b<34;b++){var bx=rnd(b)*W,by=rnd(b+50)*H;if(b<20){bx=((b%5)+.5+(rnd(b)-.5)*.7)/5*W;by=(Math.floor(b/5)+.5+(rnd(b+9)-.5)*.7)/4*H}var dl=Math.hypot(bx-W*.55,by-H*.72)/Math.hypot(W,H);bl.push({x:bx,y:by,d:dl*1.5+rnd(b+80)*.16,R:Math.max(W,H)*(.2+rnd(b+20)*.1),s:b})}
  var blob=function(o,R){t.beginPath();for(var a=0;a<=40;a++){var g=a/40*6.2832,k=1+.13*Math.sin(g*3+o.s)+.08*Math.sin(g*7+o.s*2.3)+.05*Math.sin(g*13+o.s);var X=(o.x+Math.cos(g)*R*k)*r,Y=(o.y+Math.sin(g)*R*k)*r;a?t.lineTo(X,Y):t.moveTo(X,Y)}t.fill()};
  var T1=1250,T2=850,T3=2100,st=0,last=0,said=false;
  var fr=function(now){if(!st)st=now;var e=now-st;
   var to=Math.floor(cl(e/T1)*(path.length-1));if(to>last){p.beginPath();p.moveTo(path[last][0]*r,path[last][1]*r);for(var i=last+1;i<=to;i++)p.lineTo(path[i][0]*r,path[i][1]*r);p.stroke();last=to}
   x.globalCompositeOperation='source-over';x.clearRect(0,0,cv.width,cv.height);x.drawImage(m1,0,0);x.globalCompositeOperation='source-in';x.drawImage(ln,ox*r,oy*r,dw*r,dh*r);
   if(e>T2){t.globalCompositeOperation='source-over';t.clearRect(0,0,tm.width,tm.height);var c=(e-T2)/T3;t.fillStyle='#000';
    [[1.1,.3],[1,.55],[.86,1]].forEach(function(z){t.globalAlpha=z[1];bl.forEach(function(o){var v=cl((c*1.55-o.d)/.62);if(v>0)blob(o,o.R*ease(v)*z[0]*1.25)})});t.globalAlpha=1;
    t.globalCompositeOperation='source-in';t.drawImage(img,ox*r,oy*r,dw*r,dh*r);x.globalCompositeOperation='source-over';x.drawImage(tm,0,0)}
   if(e<T1){var P=path[last];x.globalCompositeOperation='source-over';x.save();x.translate(P[0]*r,P[1]*r);x.scale(r*(W<500?.8:1.15),r*(W<500?.8:1.15));x.rotate(-.6+Math.sin(e/60)*.12);
    x.fillStyle='#e0a94f';x.fillRect(12,-7,86,14);x.fillStyle='#c98f3a';x.fillRect(12,2,86,5);x.fillStyle='#bb5238';x.fillRect(98,-7,14,14);x.fillStyle='#f3dfbd';x.beginPath();x.moveTo(0,0);x.lineTo(13,-7);x.lineTo(13,7);x.fill();x.fillStyle='#4a3f35';x.beginPath();x.moveTo(-1,0);x.lineTo(5,-3);x.lineTo(5,3);x.fill();x.restore()}
   if(!said&&e>1150){said=true;show()}
   if(e<T2+T3)requestAnimationFrame(fr);else{clearTimeout(guard);fin();setTimeout(function(){cv.remove()},700);for(var i=0;i<16;i++)leaf(pic,'left:'+(rnd(i)*90)+'%;top:'+(-4-rnd(i+4)*16)+'%;--s:'+(13+rnd(i+7)*14)+'px;--c:'+['#8fb46f','#6f9c57','#a9c48f','#d9a066'][i%4]+';--w:'+(-90+rnd(i+2)*120)+'px;animation-duration:'+(3.4+rnd(i+3)*2.6)+'s;animation-delay:'+(rnd(i+5)*1.3)+'s','once')}
  };requestAnimationFrame(fr)};
 var c=0,up=function(){if(++c===2)go()};ln.onload=up;ln.onerror=fin;ln.src='./assets/mo/hero_line.webp';if(img.complete&&img.naturalWidth)up();else{img.addEventListener('load',up);img.addEventListener('error',fin)}
}
/* 外構ができていく場面:スクロールに合わせて進む */
function build(end){
 var B=document.querySelector('.build');if(!B)return;var g=function(n){return B.querySelector('.L-'+n)},caps=B.querySelectorAll('.cap li'),dots=B.querySelectorAll('.dots li'),cur=0,tick=false;
 var seg=function(p,a,b){return cl((p-a)/(b-a))},back=function(t){var c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
 var draw=function(p){var a,e;
  a=ease(seg(p,.12,.24));g('drive').style.clipPath='inset('+(66-66*a)+'% 0 0 0)';g('drive').style.opacity=a>0?1:0;
  a=seg(p,.2,.28);g('carport').style.transform='translateY('+(-26*(1-back(a)))+'%)';g('carport').style.opacity=cl(a*3);
  a=ease(seg(p,.25,.34));g('car').style.transform='translateY('+(34*(1-a))+'%) scale('+(1.5-.5*a)+')';g('car').style.opacity=cl(a*4);
  a=seg(p,.38,.52);g('fence').style.clipPath='inset(0 '+(100-100*a)+'% 0 0)';
  a=seg(p,.48,.55);g('gate').style.transform='translateY('+(18*(1-back(a)))+'%)';g('gate').style.opacity=cl(a*3);
  a=ease(seg(p,.58,.68));g('lawn').style.clipPath='circle('+(75*a)+'% at 20% 80%)';
  a=seg(p,.63,.74);g('tree').style.transform='scale('+Math.max(0,back(a))+')';g('tree').style.opacity=a>0?1:0;
  a=ease(seg(p,.78,.88));g('night').style.opacity=.62*a;a=seg(p,.83,.92);g('light').style.opacity=a;
  a=seg(p,.88,.96);g('people').style.transform='translateY('+(5*(1-back(a)))+'%)';g('people').style.opacity=cl(a*2);
  e=p<.12?0:p<.38?1:p<.58?2:p<.78?3:4;[caps,dots].forEach(function(l){[].forEach.call(l,function(x,i){x.classList.toggle('on',i===e);x.classList.toggle('past',i<e)})});
 };
 if(end){B.classList.add('flat');draw(1);return}
 var target=0,calc=function(){var r=B.getBoundingClientRect(),h=B.offsetHeight-innerHeight;target=cl(-r.top/h*1.06)};
 var loop=function(){cur+=(target-cur)*.14;if(Math.abs(target-cur)<.0006)cur=target;draw(cur);if(cur!==target)requestAnimationFrame(loop);else tick=false};
 var on=function(){calc();if(!tick&&cur!==target){tick=true;requestAnimationFrame(loop)}};
 addEventListener('scroll',on,{passive:true});addEventListener('resize',on);calc();cur=target;draw(cur);
}
})();
