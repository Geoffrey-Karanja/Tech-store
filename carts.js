(function(){
  const cartKey = 'cart';
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  const cartItemsEl = document.getElementById('cartItems');
  const emptyStateEl = document.getElementById('emptyState');
  const cartSummaryEl = document.getElementById('cartSummary');
  const totalPriceEl = document.getElementById('totalPrice');
  const cartCountEl = document.getElementById('cartCount'); 
  const miniCountEl = document.getElementById('miniCount');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const wrapper = document.querySelector('.cart-wrapper');

  function saveCart(){
    localStorage.setItem(cartKey, JSON.stringify(cart));
    render();
  }

  function calcTotals(){
    const total = cart.reduce((s,i)=> s + (i.price * (i.quantity||0)),0);
    const count = cart.reduce((s,i)=> s + (i.quantity||0),0);
    return { total, count };
  }

  function animateTotalChange(oldTotal,newTotal){
    if(!totalPriceEl) return;
    const duration = 260;
    const startTime = performance.now();
    function step(now){
      const p = Math.min((now - startTime)/duration, 1);
      const val = (oldTotal + (newTotal - oldTotal) * easeOutCubic(p));
      totalPriceEl.textContent = val.toFixed(2);
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

  function createSparkle(x, y){
    if(!wrapper) return;
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    const wrapRect = wrapper.getBoundingClientRect();
    sp.style.left = (x - wrapRect.left - 6) + 'px';
    sp.style.top = (y - wrapRect.top - 6) + 'px';
    wrapper.appendChild(sp);
    setTimeout(()=> sp.remove(), 700);
  }

  function rippleOnClick(el, event){
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.2;
    r.style.width = r.style.height = size + 'px';
    r.style.left = (event.clientX - rect.left - size/2) + 'px';
    r.style.top = (event.clientY - rect.top - size/2) + 'px';
    el.appendChild(r);
    r.animate([{transform:'scale(0)', opacity:0.6},{transform:'scale(1)', opacity:0}], {duration:420, easing:'cubic-bezier(.2,.9,.25,1)'});
    setTimeout(()=> r.remove(), 500);
  }

  function shinePriceForIndex(idx){
    const priceEls = document.querySelectorAll('.cart-item .price');
    const el = priceEls[idx];
    if(!el) return;
    el.classList.add('shine');
    el.addEventListener('animationend', function _on(){
      el.classList.remove('shine');
      el.removeEventListener('animationend', _on);
    });
  }

  function popCartBadge(){
    if(!cartCountEl) return;
    cartCountEl.animate([{transform:'scale(1.2)'},{transform:'scale(1)'}], {duration:260, easing:'cubic-bezier(.2,.9,.25,1)'});
  }

  function render(){
    const { total, count } = calcTotals();

    if(cart.length === 0){
      emptyStateEl.style.display = 'block';
      emptyStateEl.classList.add('show');
      cartSummaryEl.style.display = 'none';
    } else {
      emptyStateEl.classList.remove('show');
      emptyStateEl.style.display = 'none';
      cartSummaryEl.style.display = 'flex';
    }

    const currentCount = Number(cartCountEl ? cartCountEl.textContent : 0);
    if(cartCountEl && currentCount !== count){
      cartCountEl.textContent = count;
      popCartBadge();
    }
    if(miniCountEl) miniCountEl.textContent = count;

    const prevTotal = Number(totalPriceEl.textContent) || 0;
    animateTotalChange(prevTotal, total);

    cartItemsEl.innerHTML = '';
    cart.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'cart-item';
      card.dataset.id = item.id;
      card.innerHTML = `
        <img src="${item.img}" alt="${escapeHtml(item.name)}" loading="lazy" />
        <div class="meta">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.name)}</p>
          <div class="price">$${item.price.toFixed(2)}</div>
          <div class="controls">
            <div class="qty-controls" aria-label="Quantity controls">
              <button class="qty-decr" data-idx="${idx}" ${item.quantity<=1?'disabled':''} aria-label="Decrease quantity">-</button>
              <span>${item.quantity}</span>
              <button class="qty-incr" data-idx="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-btn" data-idx="${idx}" aria-label="Remove item">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(card);
    });

    attachHandlers();
  }

  function attachHandlers(){
    document.querySelectorAll('.qty-decr').forEach(btn=>{
      btn.onclick = (ev) => {
        const i = Number(btn.dataset.idx);
        if(cart[i].quantity > 1){
          rippleOnClick(btn, ev);
          cart[i].quantity--;
          saveCart();
          flashQty(i,'decrease');
          shinePriceForIndex(i);
          const r = btn.getBoundingClientRect();
          createSparkle(r.left + r.width/2, r.top);
        }
      };
    });

    document.querySelectorAll('.qty-incr').forEach(btn=>{
      btn.onclick = (ev) => {
        const i = Number(btn.dataset.idx);
        rippleOnClick(btn, ev);
        cart[i].quantity++;
        saveCart();
        flashQty(i,'increase');
        shinePriceForIndex(i);
        const r = btn.getBoundingClientRect();
        createSparkle(r.left + r.width/2, r.top);
      };
    });

    document.querySelectorAll('.remove-btn').forEach(btn=>{
      btn.onclick = (ev) => {
        rippleOnClick(btn, ev);
        const i = Number(btn.dataset.idx);
        const el = btn.closest('.cart-item');
        el.style.transition = 'all .28s ease, height .28s ease, opacity .28s ease';
        el.style.opacity = '0';
        el.style.transform = 'translateX(-20px)';
        el.style.height = '0px';
        setTimeout(()=> {
          cart.splice(i, 1);
          saveCart();
        }, 280);
      };
    });
  }

  function flashQty(idx, type){
    const itemEl = document.querySelectorAll('.cart-item')[idx];
    if(!itemEl) return;
    const span = itemEl.querySelector('.qty-controls span');
    span.animate([{transform:'scale(1.18)', background:'var(--brand)', color:'#fff'},{transform:'scale(1)', background:'', color:''}], {duration:260});
    const img = itemEl.querySelector('img');
    if(img){
      img.animate([{ transform: 'translateY(-4px) scale(1.02)' }, { transform: 'translateY(0) scale(1)' }], { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)'});
    }
  }

  function escapeHtml(str){
    if(!str) return '';
    return String(str).replace(/[&<>"']/g, m=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
  }

  if(checkoutBtn){
    checkoutBtn.addEventListener('click', () => {
      alert('Proceeding to checkout — demo only. Implement real checkout flow.');
    });
  }

  render();

  window.__techstore_cart = {
    reload: render,
    addToCart: function(item){
      const existing = cart.find(i=>i.id === item.id);
      if(existing) existing.quantity = (existing.quantity||0) + (item.quantity||1);
      else cart.push(Object.assign({}, item, { quantity: item.quantity||1 }));
      saveCart();
    }
  };

  window.addEventListener('storage', (e)=>{
    if(e.key === 'cart'){
      try{
        cart = JSON.parse(e.newValue) || [];
        render();
      }catch(err){}
    }
  });

})();
