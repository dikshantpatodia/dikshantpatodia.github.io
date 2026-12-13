import{n as e}from"./utils-DtjFUMXQ.js";import{t}from"./shell-B2FLDsyS.js";var n=45;function r(r){let i=t(r,`Ready`,`${n} seconds. Answer as many as you can.`);i.body.innerHTML=`
    <div class="game__score">
      <span class="game__stat">
        <span class="game__stat-label">Score</span>
        <span class="game__stat-num" data-score>0</span>
      </span>
      <span class="game__vs" aria-hidden="true">·</span>
      <span class="game__stat game__stat--right">
        <span class="game__stat-num" data-time>${n}</span>
        <span class="game__stat-label">Seconds</span>
      </span>
    </div>
    <div class="math__question" data-question></div>
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        aria-label="Answer"
        data-input
      />
      <button class="game__btn game__btn--solid" type="submit">Go</button>
    </form>
  `;let a=i.body.querySelector(`[data-score]`),o=i.body.querySelector(`[data-time]`),s=i.body.querySelector(`[data-question]`),c=i.body.querySelector(`[data-form]`),l=i.body.querySelector(`[data-input]`),u=0,d=0,f=n,p=!1,m=!1,h=null,g=()=>{let t=Math.random()<.5,n=t?e(2,12):e(2,40),r=t?e(2,12):e(2,40);u=t?n*r:n+r,s.textContent=`${n} ${t?`×`:`+`} ${r} =`},_=()=>{h!==null&&(window.clearInterval(h),h=null)},v=()=>{m=!0,p=!1,_(),l.disabled=!0,s.textContent=``,i.status.textContent=`Time`,i.note.innerHTML=`Time. You scored <strong>${d}</strong>.`},y=()=>{p||m||(p=!0,i.status.textContent=`Go`,h=window.setInterval(()=>{--f,o.textContent=String(f),f<=0&&v()},1e3))};return c.addEventListener(`submit`,e=>{e.preventDefault(),!m&&l.value.trim()!==``&&(y(),Number(l.value)===u?(d+=1,a.textContent=String(d),g(),l.value=``):(i.note.textContent=`Not quite — try again.`,l.select()))}),i.reset.addEventListener(`click`,()=>{_(),u=0,d=0,f=n,p=!1,m=!1,l.disabled=!1,l.value=``,a.textContent=`0`,o.textContent=String(n),i.status.textContent=`Ready`,i.note.textContent=`${n} seconds. Answer as many as you can.`,g()}),g(),_}export{r as mount};