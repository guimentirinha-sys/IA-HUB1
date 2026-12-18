const promptBox=document.getElementById('prompt');
const clearButton=document.getElementById('clearPrompt');
const status=document.getElementById('copyStatus');
const saved=localStorage.getItem('aihub_prompt');
if(saved) promptBox.value=saved;
promptBox.addEventListener('input',()=>localStorage.setItem('aihub_prompt',promptBox.value));
clearButton.addEventListener('click',()=>{promptBox.value='';localStorage.removeItem('aihub_prompt');status.textContent='Texto apagado.';});
const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.tool-card')];
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(f=>f.classList.toggle('active',f===button));
  const category=button.dataset.filter;
  cards.forEach(card=>card.hidden=category!=='all'&&card.dataset.category!==category);
  document.getElementById('toolCount').textContent=String(cards.filter(c=>!c.hidden).length).padStart(2,'0');
}));
const checks=[...document.querySelectorAll('.tool-check')];
const selectedCount=document.getElementById('selectedCount');
function updateSelected(){
  const n=checks.filter(c=>c.checked).length;
  selectedCount.textContent=n+' '+(n===1?'IA selecionada':'IAs selecionadas');
}
checks.forEach(c=>c.addEventListener('change',updateSelected));
document.getElementById('selectAll').addEventListener('click',()=>{
  const visible=cards.filter(card=>!card.hidden);
  const shouldSelect=visible.some(card=>!card.querySelector('.tool-check').checked);
  visible.forEach(card=>card.querySelector('.tool-check').checked=shouldSelect);
  updateSelected();
  document.getElementById('selectAll').textContent=shouldSelect?'Desmarcar visíveis':'Selecionar todas';
});
document.getElementById('sendPrompt').addEventListener('click',async()=>{
  const value=promptBox.value.trim();
  const urls=checks.filter(c=>c.checked).map(c=>c.value);
  if(!value){status.textContent='Escreva sua instrução primeiro.';promptBox.focus();return;}
  if(!urls.length){status.textContent='Selecione pelo menos uma IA na lista abaixo.';return;}
  // Open immediately from the user gesture to reduce popup blocking.
  let opened=0;
  urls.forEach(url=>{const tab=window.open(url,'_blank');if(tab)opened++;});
  try{
    await navigator.clipboard.writeText(value);
    status.textContent=opened===urls.length
      ? 'Texto copiado e '+opened+' plataformas abertas. Em cada uma, toque no campo de mensagem e cole.'
      : 'Texto copiado. O navegador bloqueou algumas abas; abra as IAs selecionadas tocando nos cartões.';
  }catch(e){
    status.textContent='As plataformas foram abertas. A cópia automática foi bloqueada; mantenha o texto pressionado e escolha Copiar.';
  }
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
