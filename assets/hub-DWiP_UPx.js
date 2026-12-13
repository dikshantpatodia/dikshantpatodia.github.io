import{a as e,i as t,t as n}from"./utils-DtjFUMXQ.js";function r(r){let i=!1,a=null,o=0,s=!1,c=null,l=()=>{let t=e.filter(e=>e.slug!==a);return n(t.length>0?t:e).slug},u=(n,l)=>{if(i)return;let u=e.find(e=>e.slug===n);u&&t().then(()=>{if(i)return;s||(r.innerHTML=`
          <div class="hub-stage">
            <div class="hub-stage__head">
              <span class="game__label">Now playing</span>
              <h2 class="hub-stage__title" tabindex="-1" data-title></h2>
              <p class="hub-stage__blurb" data-blurb></p>
            </div>
            <div class="hub-stage__slot" data-slot></div>
            <div class="hub-stage__foot">
              <button class="cta" type="button" data-another-game>
                Another game <span aria-hidden="true">→</span>
              </button>
              <a class="hub-stage__all" href="#all-games">All games <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        `,s=!0),a=u.slug,history.replaceState(null,``,`#${u.slug}`);let e=r.querySelector(`[data-title]`),t=r.querySelector(`[data-blurb]`),n=r.querySelector(`[data-slot]`);e.textContent=u.name,t.textContent=u.blurb;let d=++o;if(u.load().then(({mount:e})=>{if(i||d!==o)return;c?.();let t=document.createElement(`div`);n.replaceChildren(t),c=e(t)??null}),l){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.focus({preventScroll:!0}),r.scrollIntoView({behavior:t?`auto`:`smooth`,block:`start`})}})},d=e=>{let t=e.target;if(!(t instanceof Element))return;if(t.closest(`[data-random-game]`)||t.closest(`[data-another-game]`)){e.preventDefault(),u(l(),!0);return}let n=t.closest(`[data-game]`);if(!n)return;e.preventDefault();let r=n.dataset.game;r&&(history.replaceState(null,``,`#${r}`),u(r,!0))},f=()=>{let t=window.location.hash.replace(/^#/,``);e.some(e=>e.slug===t)&&u(t,!1)};document.addEventListener(`click`,d),window.addEventListener(`hashchange`,f);let p=window.location.hash.replace(/^#/,``);return u(e.some(e=>e.slug===p)?p:l(),!1),()=>{i=!0,o+=1,c?.(),document.removeEventListener(`click`,d),window.removeEventListener(`hashchange`,f)}}export{r as mountHub};