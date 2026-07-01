const header=document.querySelector('.site-header');
const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('.mobile-menu');
const setMenu=open=>{document.body.classList.toggle('menu-open',open);menu.classList.toggle('is-open',open);menu.setAttribute('aria-hidden',String(!open));menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く')};
menuButton.addEventListener('click',()=>setMenu(!menu.classList.contains('is-open')));
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>36),{passive:true});

const slides=[...document.querySelectorAll('.hero-slides img')];
const dots=[...document.querySelectorAll('.hero-dots button')];
let slideIndex=0;
const showSlide=index=>{slideIndex=index;slides.forEach((el,i)=>el.classList.toggle('is-active',i===index));dots.forEach((el,i)=>el.classList.toggle('is-active',i===index))};
dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>showSlide((slideIndex+1)%slides.length),6000);

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

document.querySelectorAll('[data-drag-scroll]').forEach(rail=>{let down=false,startX=0,startLeft=0;rail.addEventListener('pointerdown',e=>{down=true;startX=e.clientX;startLeft=rail.scrollLeft;rail.classList.add('is-dragging');rail.setPointerCapture(e.pointerId)});rail.addEventListener('pointermove',e=>{if(down)rail.scrollLeft=startLeft-(e.clientX-startX)*1.25});const stop=()=>{down=false;rail.classList.remove('is-dragging')};rail.addEventListener('pointerup',stop);rail.addEventListener('pointercancel',stop)});
