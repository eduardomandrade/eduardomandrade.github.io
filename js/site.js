{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const T=document.documentElement.lang.startsWith('pt')?{all:'Todos',more:'Ler o resumo completo',less:'Mostrar menos',copy:'Copiar',copied:'Copiado',fail:'Selecione para copiar'}:{all:'All',more:'Read the full summary',less:'Show less',copy:'Copy',copied:'Copied',fail:'Select to copy'};

const hdr=$('#hdr');addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>40),{passive:true});
const links=$$('.links a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
$$('main section').forEach(s=>spy.observe(s));
const rvo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvo.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el=>rvo.observe(el));
const items=$$('#pres li');
const tags=[[T.all,/./],['Hume',/Hume/],['Smith',/Smith/],['Foucault',/Foucault/],['Homo oeconomicus',/Homo O?e?conomicus/i]];
const chips=$('#chips');
chips.innerHTML=tags.map(([t,r],i)=>`<button class="chip" data-i="${i}" aria-pressed="${i===0}">${t}<span>${items.filter(li=>r.test(li.textContent)).length}</span></button>`).join('');
chips.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const r=tags[b.dataset.i][1];$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));items.forEach(li=>li.classList.toggle('out',!r.test(li.textContent)))};
const sum=$('#sum'),more=$('#more');
more.onclick=()=>{const c=sum.classList.toggle('clamp');more.textContent=c?T.more:T.less;more.setAttribute('aria-expanded',!c)};
const cp=$('#copy');cp.onclick=async()=>{try{await navigator.clipboard.writeText($('#em').textContent);cp.textContent=T.copied}catch(_){cp.textContent=T.fail}setTimeout(()=>cp.textContent=T.copy,1800)};
}
