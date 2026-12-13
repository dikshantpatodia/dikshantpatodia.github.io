function e(e,t=``,n=``){let r=document.createElement(`div`);r.className=`game`,r.innerHTML=`
    <div class="game__bar">
      <span class="game__label" data-status></span>
      <button class="game__reset" type="button" data-reset>Reset</button>
    </div>
    <div class="game__body"></div>
    <p class="game__note" role="status" aria-live="polite" aria-atomic="true"></p>
  `,e.append(r);let i={card:r,body:r.querySelector(`.game__body`),status:r.querySelector(`[data-status]`),note:r.querySelector(`.game__note`),reset:r.querySelector(`[data-reset]`)};return i.status.textContent=t,i.note.textContent=n,i}export{e as t};