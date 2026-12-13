import{r as e,t}from"./utils-DtjFUMXQ.js";import{t as n}from"./shell-B2FLDsyS.js";var r=[`browser`,`render`,`layout`,`module`,`bundle`,`cache`,`client`,`server`,`stream`,`canvas`,`token`,`event`,`query`,`route`,`state`,`worker`,`schema`,`deploy`,`static`,`access`],i=t=>{let n=t.split(``),r=t;for(let i=0;i<12&&r===t;i+=1)e(n),r=n.join(``);return r===t?n.reverse().join(``):r};function a(e){let a=n(e,`Solved 0`,`Unscramble the word.`);a.body.innerHTML=`
    <p class="scramble__word" data-word></p>
    <form class="game__row" data-form>
      <input
        class="game__input"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-label="Your answer"
        data-input
      />
      <button class="game__btn game__btn--solid" type="submit">Check</button>
    </form>
  `;let o=a.body.querySelector(`[data-word]`),s=a.body.querySelector(`[data-form]`),c=a.body.querySelector(`[data-input]`),l=``,u=0,d=e=>{l=t(r),o.textContent=i(l).toUpperCase(),c.value=``,e&&c.focus()};s.addEventListener(`submit`,e=>{e.preventDefault(),c.value.trim().toLowerCase()===l?(u+=1,a.status.textContent=`Solved ${u}`,a.note.textContent=`Correct. Next word.`,d(!0)):(a.note.textContent=`Not quite — try again.`,c.select())}),a.reset.addEventListener(`click`,()=>{u=0,a.status.textContent=`Solved 0`,a.note.textContent=`Unscramble the word.`,d(!0)}),d(!1)}export{a as mount};