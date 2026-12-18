const promptBox=document.getElementById('prompt');
const copyButton=document.getElementById('copyPrompt');
const clearButton=document.getElementById('clearPrompt');
const status=document.getElementById('copyStatus');
const saved=localStorage.getItem('aihub_prompt');
if(saved) promptBox.value=saved;
promptBox.addEventListener('input',()=>localStorage.setItem('aihub_prompt',promptBox.value));
copyButton.addEventListener('click',async()=>{
  const value=promptBox.value.trim();
  if(!value){status.textContent='Escreva uma instrução antes de copiar.';return;}
  try{await navigator.clipboard.writeText(value);status.textContent='Instrução copiada. Abra as IAs selecionadas e cole.';}
  catch(e){promptBox.select();status.textContent='Selecione o texto e use Copiar no menu do celular.';}
});
clearButton.addEventListener('click',()=>{promptBox.value='';localStorage.removeItem('aihub_prompt');status.textContent='Campo limpo.';});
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
document.getElementById('openSelected').addEventListener('click',()=>{
  const urls=checks.filter(c=>c.checked).map(c=>c.value);
  if(!urls.length){status.textContent='Selecione pelo menos uma IA primeiro.';return;}
  urls.forEach(url=>window.open(url,'_blank','noopener'));
  status.textContent='Plataformas abertas. Copie sua instrução e cole em cada conversa.';
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
