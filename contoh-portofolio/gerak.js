/* Kartu nama yang berayun dan jendela detail karya. Nggak perlu diubah. */
document.addEventListener('click', e => {
  const buka = e.target.closest('[data-buka]');
  if(buka){ document.getElementById(buka.dataset.buka).showModal(); document.body.classList.add('kunci'); return; }
  if(e.target.closest('[data-tutup]') || e.target.tagName === 'DIALOG'){ e.target.closest('dialog').close(); return; }
  const ayun = e.target.closest('.ayun');
  if(ayun){ ayun.style.animation = 'none'; void ayun.offsetWidth; ayun.style.animation = ''; }
});
document.querySelectorAll('dialog').forEach(d => d.addEventListener('close', () => document.body.classList.remove('kunci')));
