/* ═══════════════════════════════════════
   Hotel Far-Inn Rooms — script.js
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  /* ─── Default dates ─── */
  const fmt = d => d.toISOString().split('T')[0];
  const today    = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const ci = document.getElementById('checkin');
  const co = document.getElementById('checkout');
  const mci = document.getElementById('m-ci');
  const mco = document.getElementById('m-co');

  if (ci)  ci.value  = fmt(today);
  if (co)  co.value  = fmt(tomorrow);
  if (mci) mci.value = fmt(today);
  if (mco) mco.value = fmt(tomorrow);

  /* ─── Sync strip dates → modal ─── */
  if (ci)  ci.addEventListener('change',  () => { if (mci) mci.value = ci.value; });
  if (co)  co.addEventListener('change',  () => { if (mco) mco.value = co.value; });

});

/* ─── Modal ─── */
function openModal(room) {
  if (room) {
    const sel = document.getElementById('m-rt');
    if (sel) {
      for (let o of sel.options) {
        if (o.text.startsWith(room.split(' — ')[0])) {
          sel.value = o.value;
          break;
        }
      }
      updatePrice();
    }
  }
  const overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function closeBg(e) {
  if (e.target === document.getElementById('overlay')) closeModal();
}

/* ─── Price update ─── */
function updatePrice() {
  const sel = document.getElementById('m-rt');
  if (!sel) return;
  const price = parseInt(sel.value);
  const fmt   = n => '₹' + n.toLocaleString('en-IN');
  const psR   = document.getElementById('ps-r');
  const psT   = document.getElementById('ps-t');
  if (psR) psR.textContent = fmt(price);
  if (psT) psT.textContent = fmt(price);
}

/* ─── Confirm booking ─── */
function confirmBooking() {
  const name  = document.querySelector('.modal-body input[type="text"]');
  const phone = document.querySelector('.modal-body input[type="tel"]');
  const nameVal  = name  ? name.value.trim()  : '';
  const phoneVal = phone ? phone.value.trim() : '';

  if (!nameVal) { alert('Please enter your full name.'); return; }
  if (!phoneVal) { alert('Please enter your mobile number.'); return; }

  alert(
    '✅ Reservation Received!\n\n' +
    'Thank you, ' + nameVal + '!\n' +
    'Hotel Far-Inn Rooms will contact you at ' + phoneVal + ' shortly.\n\n' +
    'For immediate assistance: 09003344998'
  );
  closeModal();
}
