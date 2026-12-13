import{n as e}from"./index-sE1Ni3XC.js";import{a as t,i as n,t as r}from"./utils-DtjFUMXQ.js";function i(i){n().then(()=>{i.innerHTML=`
      <div class="play-card">
        <div class="play-card__head">
          <span class="game__label">Random pick</span>
          <h3 class="play-card__title" aria-live="polite" data-title></h3>
          <p class="play-card__blurb" data-blurb></p>
        </div>
        <div class="play-card__stage" data-stage></div>
        <div class="play-card__foot">
          <button class="cta" type="button" data-another>
            Play another game <span aria-hidden="true">→</span>
          </button>
          <a class="play-card__all" href="/games/">All ${e} games</a>
        </div>
      </div>
    `;let n=i.querySelector(`[data-title]`),a=i.querySelector(`[data-blurb]`),o=i.querySelector(`[data-stage]`),s=i.querySelector(`[data-another]`),c=null,l=0,u=null,d=e=>{c=e.slug,n.textContent=e.name,a.textContent=e.blurb;let t=++l;e.load().then(({mount:e})=>{if(t!==l)return;u?.();let n=document.createElement(`div`);o.replaceChildren(n),u=e(n)??null})};s.addEventListener(`click`,()=>{let e=t.filter(e=>e.slug!==c);d(r(e.length>0?e:t))}),d(r(t))})}export{i as mountFeature};