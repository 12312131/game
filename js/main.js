function toggleMenu(){const n=document.querySelector(".nav");if(n)n.style.display=n.style.display==="flex"?"none":"flex"}
function subscribe(e){e.preventDefault();alert("Subscribed! You will get weekly game updates.");e.target.reset();return false}
document.addEventListener("DOMContentLoaded",()=>{
  const bar=document.getElementById("progress-bar");
  if(bar)window.addEventListener("scroll",()=>{const s=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=Math.min(s/h*100,100)+"%"});
  document.querySelectorAll("img[data-src]").forEach(img=>{const o=new IntersectionObserver(e=>{e.forEach(en=>{if(en.isIntersecting){en.target.src=en.target.dataset.src;o.unobserve(en.target)}})});o.observe(img)});
});