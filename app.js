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
  try{await navigator.clipboard.writeText(value);status.textContent='Instrução copiada. Abra uma IA e cole no campo de conversa.';}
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
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
