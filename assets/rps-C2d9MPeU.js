import{t as e}from"./shell-B2FLDsyS.js";var t=[`rock`,`paper`,`scissors`],n={rock:`scissors`,paper:`rock`,scissors:`paper`},r={win:`You win.`,lose:`You lose.`,draw:`Draw.`},i=e=>e!==void 0&&t.includes(e),a=()=>t[Math.floor(Math.random()*t.length)]??`rock`,o=(e,t)=>e===t?`draw`:n[e]===t?`win`:`lose`;function s(t){let n=e(t,`Rock · paper · scissors`,`Pick a move to start.`);n.body.innerHTML=`
    <div class="game__score">
      <span class="game__stat">
        <span class="game__stat-label">You</span>
        <span class="game__stat-num" data-you>0</span>
      </span>
      <span class="game__vs" aria-hidden="true">vs</span>
      <span class="game__stat game__stat--right">
        <span class="game__stat-num" data-cpu>0</span>
        <span class="game__stat-label">Computer</span>
      </span>
    </div>
    <div class="game__grid game__grid--3" role="group" aria-label="Choose your move">
      <button class="game__btn" type="button" data-move="rock">Rock</button>
      <button class="game__btn" type="button" data-move="paper">Paper</button>
      <button class="game__btn" type="button" data-move="scissors">Scissors</button>
    </div>
  `;let s=n.body.querySelector(`[data-you]`),c=n.body.querySelector(`[data-cpu]`),l=0,u=0,d=()=>{s.textContent=String(l),c.textContent=String(u)},f=e=>{let t=a(),i=o(e,t);i===`win`?l+=1:i===`lose`&&(u+=1),d(),n.note.innerHTML=`You played ${e}. Computer played ${t}. <strong>${r[i]}</strong>`};n.card.addEventListener(`click`,e=>{let t=e.target;if(!(t instanceof Element))return;let n=t.closest(`[data-move]`);n&&i(n.dataset.move)&&f(n.dataset.move)}),n.reset.addEventListener(`click`,()=>{l=0,u=0,d(),n.note.textContent=`Pick a move to start.`})}export{s as mount};