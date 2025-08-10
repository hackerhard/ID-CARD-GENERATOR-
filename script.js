/* Multiple card generator with image download (html2canvas) */
document.addEventListener('DOMContentLoaded', ()=>{

  const form = document.getElementById('cardForm');
  const cardsWrap = document.getElementById('cardsWrap');
  const addBtn = document.getElementById('addEntry');
  const clearAll = document.getElementById('clearAll');

  function readFileAsDataURL(file){
    return new Promise((res, rej)=>{
      const reader = new FileReader();
      reader.onload = ()=>res(reader.result);
      reader.onerror = ()=>rej();
      reader.readAsDataURL(file);
    });
  }

  addBtn.addEventListener('click', async ()=>{
    // collect values
    const name = form.name.value.trim() || 'Student Name';
    const id = form.id.value.trim() || 'ID001';
    const guardian = form.guardian.value.trim() || 'Guardian';
    const gender = form.gender.value || '-';
    const dob = form.dob.value || '';
    const address = form.address.value.trim() || '';
    const blood = form.blood.value || '-';
    const contact = form.contact.value.trim() || '';
    let photoData = '';
    if(form.photo.files && form.photo.files[0]){
      try{
        photoData = await readFileAsDataURL(form.photo.files[0]);
      }catch(e){
        console.warn('photo read failed');
      }
    } else {
      // placeholder avatar
      photoData = '';
    }

    createCard({name,id,guardian,gender,dob,address,blood,contact,photoData});
    form.reset();
  });

  clearAll.addEventListener('click', ()=>{
    cardsWrap.innerHTML = '';
  });

  function createCard(data){
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="top-banner">
        <div class="logo-wrap"><img src="logo.svg" alt="logo"></div>
        <div class="brand">
          <h1>MADRASATHUL ABRAR</h1>
          <p>BEACH ROAD. THAZHANGADI. VATAKARA</p>
        </div>
        <div style="text-align:right">
          <div style="font-size:14px;color:#555">ID NO</div>
          <div class="idno">${escapeHtml(data.id)}</div>
        </div>
      </div>

      <div class="main">
        <div class="photo"><img src="${data.photoData || 'logo.svg'}" alt="photo"></div>
        <div class="info">
          <div style="font-size:12px;color:#666">STUDENT NAME</div>
          <h2>${escapeHtml(data.name)}</h2>

          <div class="kv">
            <div class="item"><div class="label">Guardian Name</div><div class="value">${escapeHtml(data.guardian)}</div></div>
            <div class="item"><div class="label">Gender</div><div class="value">${escapeHtml(data.gender)}</div></div>
            <div class="item"><div class="label">DOB</div><div class="value">${escapeHtml(data.dob)}</div></div>
            <div class="item"><div class="label">Blood Group</div><div class="value">${escapeHtml(data.blood)}</div></div>
            <div class="item"><div class="label">Contact</div><div class="value">${escapeHtml(data.contact)}</div></div>
          </div>

          <div class="hr-like"></div>

          <div style="font-size:13px;color:#444; margin-top:8px"><strong>ADDRESS</strong><div style="font-weight:600; margin-top:6px; color:var(--teal)">${escapeHtml(data.address)}</div></div>

        </div>
      </div>

      <div class="bottom-bar">
        <div class="left">ADDRESS : BEACH ROAD.THAZHANGADI.VATAKARA</div>
        <div class="right">CONTACT : +91 85904 08094</div>
      </div>

      <div style="display:flex; gap:8px; margin-top:12px;">
        <button class="btn primary downloadBtn">Download Card</button>
        <button class="btn ghost removeBtn">Remove</button>
      </div>
    `;

    // attach handlers
    const downloadBtn = card.querySelector('.downloadBtn');
    downloadBtn.addEventListener('click', ()=> downloadCard(card, data.id || 'ID'));

    const removeBtn = card.querySelector('.removeBtn');
    removeBtn.addEventListener('click', ()=> card.remove());

    cardsWrap.appendChild(card);
    // scroll into view
    card.scrollIntoView({behavior:'smooth'});
  }

  function downloadCard(cardEl, filename){
    // temporarily scale for better resolution
    const scale = 2;
    const opts = {
      scale: scale,
      useCORS: true,
      backgroundColor: null,
      width: cardEl.offsetWidth * scale,
      height: cardEl.offsetHeight * scale,
      scrollY: -window.scrollY
    };
    html2canvas(cardEl, opts).then(canvas=>{
      const link = document.createElement('a');
      link.download = (filename || 'card') + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }).catch(err=>{
      alert('Failed to generate image. Try again.');
      console.error(err);
    });
  }

  function escapeHtml(s){
    if(!s) return '';
    return s.replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
  }

});
