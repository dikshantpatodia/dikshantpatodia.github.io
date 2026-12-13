import{t as e}from"./utils-DtjFUMXQ.js";import{t}from"./shell-B2FLDsyS.js";var n=[`the morning sun slowly lights up the quiet streets`,`somewhere beyond the clouds the sky is always blue`,`good things take time and patience makes them sweeter`,`the sound of rain makes everything feel peaceful`,`every sunset brings a chance to start again tomorrow`,`happiness often hides in the smallest moments`,`a quiet mind can hear what noise tends to hide`,`the world feels smaller when you share a smile`,`sometimes doing nothing is exactly what you need`,`a beautiful journey begins with a single step`,`fresh flowers make even ordinary days feel special`,`the stars shine brightest on the darkest nights`,`a warm cup of coffee makes mornings feel better`,`little adventures often become the best memories`,`life becomes lighter when you learn to let go`,`the best conversations happen without watching the clock`,`a gentle breeze can make a summer day perfect`,`some moments are too beautiful to put into words`,`there is always something new waiting around the corner`];function r(r){let i=t(r,`Ready`,`Type the sentence exactly as written.`);i.body.innerHTML=`
    <p class="type__text" data-text></p>
    <input
      class="game__input type__input"
      type="text"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      aria-label="Type the sentence"
      data-input
    />
  `;let a=i.body.querySelector(`[data-text]`),o=i.body.querySelector(`[data-input]`),s=e(n),c=null,l=!1,u=()=>{a.textContent=s,o.value=``,c=null,l=!1,i.status.textContent=`Ready`,i.note.textContent=`Type the sentence exactly as written.`};o.addEventListener(`input`,()=>{if(!l){if(c===null&&(c=performance.now()),o.value===s){l=!0;let e=Math.max((performance.now()-c)/1e3,.1),t=Math.round(s.length/5/(e/60));i.status.textContent=`${t} wpm`,i.note.innerHTML=`<strong>${t} wpm</strong> in ${e.toFixed(1)}s. Reset for another sentence.`}else i.status.textContent=`${o.value.length}/${s.length}`}}),i.reset.addEventListener(`click`,()=>{s=e(n),u(),o.focus()}),u()}export{r as mount};