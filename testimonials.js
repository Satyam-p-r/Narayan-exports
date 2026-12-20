(()=>{'use strict';
 const root=document.querySelector('[data-review-carousel]');if(!root)return;
 const slides=[...root.querySelectorAll('[data-review-slide]')],controls=root.querySelector('.review-controls'),dotsRoot=root.querySelector('.review-dots'),stage=root.querySelector('.review-stage'),prev=root.querySelector('.review-prev'),next=root.querySelector('.review-next'),toggle=root.querySelector('.review-toggle');
 if(slides.length<2)return;
 const t=k=>translations[document.documentElement.lang]?.[k]||translations.en[k]||k;
 let current=0,timer=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,hover=false,focused=false;
 const dots=slides.map((slide,i)=>{const b=document.createElement('button');b.type='button';b.addEventListener('click',()=>show(i,true));dotsRoot.append(b);return b});
 function labels(){prev.setAttribute('aria-label',t('review_previous'));next.setAttribute('aria-label',t('review_next'));dotsRoot.setAttribute('aria-label',t('testimonials'));toggle.textContent=t(paused?'review_play':'review_pause');toggle.setAttribute('aria-label',toggle.textContent);dots.forEach((dot,i)=>dot.setAttribute('aria-label',t('review_slide')+' '+(i+1)+' / '+slides.length));}
 function schedule(){clearTimeout(timer);timer=null;if(!paused&&visible&&!hover&&!focused&&!document.hidden){const length=slides[current].querySelector('blockquote').textContent.trim().split(/\s+/).length;timer=setTimeout(()=>show(current+1,false),Math.max(6500,Math.min(16000,length*280+1400)));}}
 function show(i,manual){current=(i+slides.length)%slides.length;slides.forEach((slide,n)=>{slide.classList.toggle('is-active',n===current);slide.setAttribute('aria-hidden',String(n!==current));slide.inert=n!==current;dots[n].setAttribute('aria-current',String(n===current));});stage.setAttribute('aria-live',manual?'polite':'off');schedule();}
 prev.addEventListener('click',()=>show(current-1,true));next.addEventListener('click',()=>show(current+1,true));
 toggle.addEventListener('click',()=>{paused=!paused;labels();schedule()});
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
 root.addEventListener('pointerleave',()=>{hover=false;schedule()});
 // Focus on controls pauses automatic rotation, preventing unexpected movement while navigating.
 root.addEventListener('focusin',()=>{focused=true;schedule()});
 root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;schedule()}});
 document.addEventListener('visibilitychange',schedule);
 document.querySelector('#language')?.addEventListener('change',labels);
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);schedule()},{threshold:0.15}).observe(root)}else visible=true;
 root.classList.add('is-ready');controls.hidden=false;labels();show(0,false);
})();
