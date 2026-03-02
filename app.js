(function(){
  const qs = (sel, el=document) => el.querySelector(sel);
  const qsa = (sel, el=document) => Array.from(el.querySelectorAll(sel));

  // Active link highlighting
  const path = location.pathname.split('/').pop() || 'index.html';
  qsa('a[data-page]').forEach(a=>{
    if(a.getAttribute('data-page') === path) a.classList.add('active');
  });

  // Inventory filters
  const invTable = qs('[data-inventory]');
  if(invTable){
    const rows = qsa('tbody tr', invTable);
    const search = qs('#invSearch');
    const typeSel = qs('#invType');
    const stockSel = qs('#invStock');

    const apply = ()=>{
      const q = (search?.value || '').trim().toLowerCase();
      const type = typeSel?.value || 'all';
      const stock = stockSel?.value || 'all';

      rows.forEach(r=>{
        const text = r.innerText.toLowerCase();
        const rType = r.getAttribute('data-type');
        const rStock = r.getAttribute('data-stock');
        const okQ = !q || text.includes(q);
        const okType = (type==='all' || rType===type);
        const okStock = (stock==='all' || rStock===stock);
        r.style.display = (okQ && okType && okStock) ? '' : 'none';
      });
    };

    [search, typeSel, stockSel].forEach(el=>{
      if(el) el.addEventListener('input', apply);
      if(el) el.addEventListener('change', apply);
    });
  }

  // Copy phone/email buttons
  qsa('[data-copy]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const value = btn.getAttribute('data-copy');
      try{
        await navigator.clipboard.writeText(value);
        const old = btn.textContent;
        btn.textContent = 'Скопировано';
        setTimeout(()=>btn.textContent = old, 900);
      }catch(e){}
    });
  });
})();
