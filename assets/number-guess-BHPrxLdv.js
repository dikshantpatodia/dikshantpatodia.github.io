import{n as e}from"./utils-DtjFUMXQ.js";import{t}from"./shell-B2FLDsyS.js";function n(n){let r=t(n,`1 – 100`,`I picked a number. Guess it.`);r.body.innerHTML=`
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="number"
        inputmode="numeric"
        min="1"
        max="100"
        step="1"
        placeholder="1–100"
        aria-label="Your guess"
        data-guess
      />
      <button class="game__btn game__btn--solid" type="submit">Guess</button>
    </form>
  `;let i=r.body.querySelector(`[data-form]`),a=r.body.querySelector(`[data-guess]`),o=e(1,100),s=0,c=!1,l=t=>{o=e(1,100),s=0,c=!1,a.value=``,r.status.textContent=`1 – 100`,r.note.textContent=`I picked a number. Guess it.`,t&&a.focus()};i.addEventListener(`submit`,e=>{if(e.preventDefault(),c)return;let t=Number(a.value);!Number.isInteger(t)||t<1||t>100?r.note.textContent=`Whole numbers from 1 to 100 only.`:(s+=1,r.status.textContent=`${s} ${s===1?`guess`:`guesses`}`,t===o?(c=!0,r.note.innerHTML=`Got it in <strong>${s}</strong> ${s===1?`guess`:`guesses`}.`):(r.note.textContent=t<o?`Too low — try higher.`:`Too high — try lower.`,a.select()))}),r.reset.addEventListener(`click`,()=>l(!0))}export{n as mount};