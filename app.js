// ── STATE ──────────────────────────────────────────────────────────────────
let currentStep = 1;
let currentPrescription = null;
let selectedPharmacy = null;
let selectedPayMethod = null;

// ── TAB SWITCHING ──────────────────────────────────────────────────────────
function switchTab(tab) {
  document.getElementById('view-patient').classList.toggle('hidden', tab !== 'patient');
  document.getElementById('view-pharmacy').classList.toggle('hidden', tab !== 'pharmacy');
  document.getElementById('tab-patient').classList.toggle('active', tab === 'patient');
  document.getElementById('tab-pharmacy').classList.toggle('active', tab !== 'patient');
  document.getElementById('hero-title').textContent = tab === 'patient' ? 'Online Pharmacy' : 'Pharmacy Dispensing Portal';
  document.getElementById('hero-sub').textContent = tab === 'patient'
    ? 'Enter your prescription code from your doctor to order medication.'
    : 'Verify patient dispensing codes and confirm medication collection.';
}

// ── STEP HELPERS ──────────────────────────────────────────────────────────
function setStep(n) {
  currentStep = n;
  // Update dots
  for (let i = 1; i <= 4; i++) {
    const dot = document.querySelector(`#step-dot-${i} .step-dot`);
    if (!dot) continue;
    dot.classList.remove('active', 'done');
    if (i < n) dot.classList.add('done'), dot.textContent = '✓';
    else if (i === n) dot.classList.add('active'), dot.textContent = i;
    else dot.textContent = i;
    const label = document.querySelector(`#step-dot-${i} .step-label`);
    if (label) label.style.color = i <= n ? 'var(--primary)' : 'var(--subtle)';
  }
  // Update lines
  for (let i = 1; i <= 3; i++) {
    const line = document.getElementById(`line-${i}`);
    if (line) line.classList.toggle('done', i < n);
  }
  // Show/hide sections
  document.getElementById('s1').classList.toggle('hidden', n !== 1);
  document.getElementById('s2').classList.toggle('hidden', n !== 2);
  document.getElementById('s3').classList.toggle('hidden', n !== 3);
  document.getElementById('s4').classList.toggle('hidden', n !== 4);
}

// ── PATIENT FLOW ──────────────────────────────────────────────────────────

function verifyCode() {
  const val = document.getElementById('rx-input').value.trim().toUpperCase();
  const rx = PRESCRIPTIONS[val];
  if (!rx) {
    document.getElementById('rx-error').textContent = 'Invalid prescription code. Please check and try again.';
    return;
  }
  document.getElementById('rx-error').textContent = '';
  currentPrescription = rx;
  renderPrescription();
  renderPharmacies();
  setStep(2);
}

function renderPrescription() {
  const rx = currentPrescription;
  document.getElementById('rx-info').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:20px">
      <div>
        <h2 class="card-title" style="margin-bottom:4px">Prescription Verified</h2>
        <p style="margin:0;font-size:14px;color:var(--muted)">Code: <span style="font-family:monospace;font-weight:700;color:var(--primary)">${rx.code}</span></p>
      </div>
      <span class="badge badge-primary">✓ Valid</span>
    </div>
    <div class="info-grid">
      ${[['Patient', rx.patientName], ['Doctor', rx.doctorName], ['Specialty', rx.specialty], ['Date Issued', rx.date]].map(([l,v]) => `
        <div>
          <p class="info-item-label">${l}</p>
          <p class="info-item-value">${v}</p>
        </div>`).join('')}
    </div>
  `;

  document.getElementById('rx-meds').innerHTML = `
    <h3 style="font-size:16px;font-weight:700;color:var(--text);margin-bottom:16px">Prescribed Medications</h3>
    ${rx.medications.map(m => `
      <div class="med-item">
        <div style="flex:1">
          <p class="med-name">${m.name}</p>
          <p class="med-details">${m.frequency} · ${m.duration} · ${m.instructions}</p>
        </div>
        <span class="badge badge-success">In Stock</span>
      </div>`).join('')}
  `;
}

function renderPharmacies() {
  document.getElementById('pharmacy-list').innerHTML = PHARMACIES.map(p => `
    <div class="pharmacy-option" id="pharm-${p.id}" onclick="choosePharmacy(${p.id})">
      <div>
        <p class="pharmacy-name">${p.name}</p>
        <p class="pharmacy-sub">${p.area} · ${p.distance} away · ★ ${p.rating}</p>
      </div>
      <span class="badge badge-success">Available</span>
    </div>`).join('');
}

function choosePharmacy(id) {
  selectedPharmacy = PHARMACIES.find(p => p.id === id);
  document.querySelectorAll('.pharmacy-option').forEach(el => el.classList.remove('selected'));
  document.getElementById(`pharm-${id}`).classList.add('selected');
  setTimeout(() => {
    document.getElementById('s3-pharmacy-name').textContent = `Pharmacy: ${selectedPharmacy.name}`;
    setStep(3);
  }, 200);
}

function selectPayMethod(method) {
  selectedPayMethod = method;
  document.getElementById('pay-mpesa').classList.toggle('selected', method === 'mpesa');
  document.getElementById('pay-card').classList.toggle('selected', method === 'card');
  document.getElementById('mpesa-field').classList.toggle('hidden', method !== 'mpesa');
}

function pay() {
  if (!selectedPayMethod) return;
  const btn = document.getElementById('pay-btn');
  const spinner = document.getElementById('pay-spinner');
  btn.classList.add('hidden');
  spinner.classList.remove('hidden');
  const msg = selectedPayMethod === 'mpesa'
    ? `STK push sent to ${document.getElementById('mpesa-phone').value}. Waiting for confirmation...`
    : 'Processing card payment...';
  document.getElementById('pay-spinner-msg').textContent = msg;

  setTimeout(() => {
    spinner.classList.add('hidden');
    const code = DISPENSING_CODES[currentPrescription.code];
    document.getElementById('s4-code').textContent = code;
    document.getElementById('s4-pharmacy').textContent = `Present this code at ${selectedPharmacy.name} to collect your medication.`;
    document.getElementById('s4-patient').textContent = `Valid for 48 hours · ${currentPrescription.patientName}`;
    setStep(4);
  }, 3000);
}

function resetPatient() {
  currentPrescription = null;
  selectedPharmacy = null;
  selectedPayMethod = null;
  document.getElementById('rx-input').value = '';
  document.getElementById('rx-error').textContent = '';
  document.getElementById('mpesa-field').classList.add('hidden');
  document.getElementById('pay-btn').classList.remove('hidden');
  document.getElementById('pay-spinner').classList.add('hidden');
  document.getElementById('pay-mpesa').classList.remove('selected');
  document.getElementById('pay-card').classList.remove('selected');
  setStep(1);
}

// ── PHARMACY PORTAL ──────────────────────────────────────────────────────

let currentOrder = null;

function verifyDisp() {
  const val = document.getElementById('disp-input').value.trim().toUpperCase();
  const rx = DISPENSE_MAP[val];
  if (!rx) {
    document.getElementById('disp-error').textContent = 'Invalid dispensing code. Please check and try again.';
    return;
  }
  document.getElementById('disp-error').textContent = '';
  currentOrder = rx;
  renderOrder();
  document.getElementById('ph-enter').classList.add('hidden');
  document.getElementById('ph-order').classList.remove('hidden');
}

function renderOrder() {
  const rx = currentOrder;
  document.getElementById('ph-order-info').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border)">
      <h2 class="card-title" style="margin:0">Prescription Verified</h2>
      <span class="badge badge-primary">✓ Ready to Dispense</span>
    </div>
    <div class="info-grid">
      ${[['Patient', rx.patientName], ['Doctor', rx.doctorName], ['Diagnosis', rx.diagnosis], ['Date Issued', rx.date]].map(([l,v]) => `
        <div>
          <p class="info-item-label">${l}</p>
          <p class="info-item-value">${v}</p>
        </div>`).join('')}
    </div>
  `;
  document.getElementById('ph-order-info').classList.add('portal-header');

  document.getElementById('ph-order-meds').innerHTML = `
    <h3 style="font-size:16px;font-weight:700;color:var(--text);margin-bottom:16px">Medications to Dispense</h3>
    ${rx.medications.map(m => `
      <div class="med-item">
        <div style="flex:1">
          <p class="med-name">${m.name}</p>
          <p class="med-details">${m.dosage} · ${m.frequency} · ${m.duration}</p>
        </div>
        <span class="badge badge-success">In Stock</span>
      </div>`).join('')}
  `;
}

function confirmDispense() {
  const btn = document.getElementById('dispense-btn');
  const spinner = document.getElementById('ph-spinner');
  btn.classList.add('hidden');
  spinner.classList.remove('hidden');

  setTimeout(() => {
    spinner.classList.add('hidden');
    const now = new Date().toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' });
    document.getElementById('ph-success-name').textContent = `Medications dispensed to ${currentOrder.patientName}`;
    document.getElementById('ph-success-time').textContent = `Record saved · ${now}`;
    document.getElementById('ph-order').classList.add('hidden');
    document.getElementById('ph-success').classList.remove('hidden');
  }, 2000);
}

function resetPharmacy() {
  currentOrder = null;
  document.getElementById('disp-input').value = '';
  document.getElementById('disp-error').textContent = '';
  document.getElementById('ph-enter').classList.remove('hidden');
  document.getElementById('ph-order').classList.add('hidden');
  document.getElementById('ph-success').classList.add('hidden');
  document.getElementById('dispense-btn').classList.remove('hidden');
  document.getElementById('ph-spinner').classList.add('hidden');
}

// ── INIT ──────────────────────────────────────────────────────────────────
setStep(1);
