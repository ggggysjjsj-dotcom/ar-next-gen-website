// ===== MEMBERS PAGE =====
function renderMembers(){
  return `<div class="page active"><div class="page-header">
    <div class="section-label">MEMBERS</div><h1>สมาชิกสภานักเรียน</h1>
    <p>พบกับทีมงานที่พร้อมทำงานเพื่อพวกเราทุกคน</p></div>
    <div class="container">
    <div class="filter-tabs" id="member-filters">
      ${data.memberCategories.map((c,i)=>`<button class="filter-tab ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div class="members-grid" id="members-list">${renderMemberCards(data.members)}</div>
  </div></div>`;
}
function renderMemberCards(members){
  return members.map(m=>`
    <div class="glass-card member-card reveal">
      <img src="${m.img}" alt="${m.nickname}" class="m-img">
      <div class="m-nick">${m.nickname}</div>
      <div class="m-pos">${m.position}</div>
      <div class="m-role">${m.role}</div>
      <div class="m-tags">${m.skills.map(s=>`<span class="m-tag">${s}</span>`).join('')}</div>
      <div class="m-socials">${(m.socials||[]).map(s=>{const p=getPlatformInfo(s.platform);return `<a href="${s.url}" target="_blank" title="${p.name}">${p.icon}</a>`}).join('')}</div>
      <button class="btn btn-outline m-btn" onclick="navigateTo('member-detail',${m.id})">ดูโปรไฟล์</button>
    </div>`).join('');
}

// ===== MEMBER DETAIL =====
function renderMemberDetail(id){
  const mIndex = data.members.findIndex(x=>x.id===id);
  if(mIndex === -1) return '<div class="page active container" style="padding-top:120px"><h2>ไม่พบสมาชิก</h2></div>';
  const m = data.members[mIndex];
  
  const prevId = mIndex > 0 ? data.members[mIndex - 1].id : data.members[data.members.length - 1].id;
  const nextId = mIndex < data.members.length - 1 ? data.members[mIndex + 1].id : data.members[0].id;
  
  return `
  <div class="page active page-member-detail">
    <div class="md-space-bg">
      <div class="md-aurora" id="aurora-container">
        <div class="aurora-glow aurora-1"></div>
        <div class="aurora-glow aurora-2"></div>
        <div class="aurora-glow aurora-3"></div>
        <div class="aurora-glow aurora-4"></div>
      </div>
    </div>
    <div class="md-container">
      <div class="md-top-nav">
        <button class="md-back-btn" onclick="navigateTo('members')" style="position:relative;z-index:20;">← กลับหน้าสมาชิก</button>
      </div>
      
      <div class="md-main-display">
        <button class="md-nav-btn md-prev" onclick="navigateTo('member-detail', ${prevId})" style="position:relative;z-index:20;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        
        <div class="md-portrait-wrapper">
          <div class="md-portrait">
            <img src="${m.img}" alt="${m.nickname}">
          </div>
          <div class="md-name-card">
            <h1 class="md-nickname">${m.nickname}</h1>
            <div class="md-fullname">${m.fullname}</div>
            <div class="md-position">${m.position}</div>
            <div class="md-socials">
              ${(m.socials||[]).map(s=>{const p=getPlatformInfo(s.platform);return `<a href="${s.url}" target="_blank" title="${p.name}">${p.icon}</a>`}).join('')}
            </div>
          </div>
        </div>
        
        <button class="md-nav-btn md-next" onclick="navigateTo('member-detail', ${nextId})" style="position:relative;z-index:20;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      
      <div class="md-info-cards">
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
            <h3>หน้าที่รับผิดชอบ</h3>
          </div>
          <p>${m.role}</p>
          <div class="md-card-num">01</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
            <h3>ประวัติย่อ</h3>
          </div>
          <p>${m.bio}</p>
          <div class="md-card-num">02</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
            <h3>ความถนัด</h3>
          </div>
          <div class="md-tags">${m.skills.map(s=>`<span class="md-tag">${s}</span>`).join('')}</div>
          <div class="md-card-num">03</div>
        </div>
        <div class="md-card">
          <div class="md-card-header">
            <div class="md-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 13L2 9Z"/></svg></div>
            <h3>จุดเด่น</h3>
          </div>
          <p>${m.strengths}</p>
          <div class="md-card-num">04</div>
        </div>
      </div>
      
      <div class="md-other-members">
        <div class="md-other-header">
          <div>
            <div class="md-other-label">OTHER MEMBERS</div>
            <h2>สมาชิกคนอื่น ๆ</h2>
          </div>
          <div class="md-filters">
            <button class="md-filter-btn active">ทั้งหมด</button>
            <button class="md-filter-btn">ประธาน</button>
            <button class="md-filter-btn">รองประธาน</button>
            <button class="md-filter-btn">กรรมการ</button>
            <button class="md-filter-btn">ฝ่ายต่างๆ</button>
          </div>
          <div class="md-nav-small">
            <button class="md-nav-sm-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button>
            <button class="md-nav-sm-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></button>
          </div>
        </div>
      </div>
      
    </div>
  </div>`;
}

// ===== POLICY DETAIL =====
function renderPolicyDetail(id){
  const p=data.policies.find(x=>x.id===id);
  if(!p) return '<div class="page active container" style="padding-top:120px"><h2>ไม่พบนโยบาย</h2></div>';
  return `<div class="page active"><div class="member-detail container">
    <div class="detail-back" onclick="navigateTo('policies')">← กลับหน้านโยบาย</div>
    <div class="detail-layout">
      <div class="detail-photo"><div class="glow"></div><img src="${p.img}" alt="${p.title}" style="object-fit:cover;border-radius:16px;width:100%"></div>
      <div class="detail-info">
        <div><span class="badge badge-green" style="margin-bottom:12px;display:inline-block">${p.category}</span>
        <div class="di-name" style="font-size:2rem">${p.title}</div></div>
        <div class="detail-section"><h3>รายละเอียดนโยบาย</h3><p>${p.desc}</p></div>
        ${p.purpose?`<div class="detail-section"><h3>ทำเพื่ออะไร?</h3><p>${p.purpose}</p></div>`:''}
        ${p.benefits?`<div class="detail-section"><h3>นักเรียนได้ประโยชน์อะไร?</h3><p>${p.benefits}</p></div>`:''}
      </div>
    </div>
  </div></div>`;
}

// ===== VOICEHUB PAGE =====
function renderVoiceHub(){
  return `<div class="page active"><div class="page-header">
    <div class="section-label">VOICE HUB</div><h1>ความคิดเห็นและการมีส่วนร่วม</h1>
    <p>เสียงของคุณ สำคัญกับการเปลี่ยนแปลง</p></div>
    <div class="container"><div class="voice-layout">
    <div class="voice-main">
      <div class="comment-form glass-card">
        <textarea id="comment-input" placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."></textarea>
        <div class="form-actions">
          <span style="font-size:.75rem;color:var(--text2)">ไม่จำเป็นต้องใส่ชื่อจริง</span>
          <button class="btn btn-primary" id="submit-comment">ส่งความคิดเห็น</button>
        </div>
      </div>
      <div class="filter-tabs" style="justify-content:flex-start;margin-bottom:20px">
        <button class="filter-tab active">ทั้งหมด</button><button class="filter-tab">ล่าสุด</button>
        <button class="filter-tab">ยอดนิยม</button>
      </div>
      <div id="comments-list">${renderComments(data.comments)}</div>
    </div>
    <div class="voice-sidebar">
      <h3>วิธีแสดงความคิดเห็น</h3>
      <div class="guide-card glass-card">
        <div class="guide-step"><div class="step-num">1</div><div class="step-text">พิมพ์ข้อความที่ต้องการเสนอ</div></div>
        <div class="guide-step"><div class="step-num">2</div><div class="step-text">กดปุ่มส่งความคิดเห็น</div></div>
        <div class="guide-step"><div class="step-num">3</div><div class="step-text">สภานักเรียนจะรับเรื่องและตอบกลับ</div></div>
      </div>
      <h3>สถิติการมีส่วนร่วม</h3>
      <div class="glass-card" style="text-align:center;padding:20px">
        <div style="font-size:2rem;font-weight:700;color:var(--green)">${data.comments.length}</div>
        <div style="font-size:.8rem;color:var(--text2)">ความคิดเห็นทั้งหมด</div>
      </div>
    </div>
  </div></div></div>`;
}
function renderComments(comments){
  return comments.map(c=>`
    <div class="comment-card">
      <div class="comment-header">
        <div class="comment-avatar">${c.initial}</div>
        <div><div class="comment-user">${c.user}</div><div class="comment-date">${c.date}</div></div>
      </div>
      <div class="comment-body">${c.text}</div>
      <div class="comment-actions">
        <button onclick="voteComment(${c.id})">👍 <span id="vote-${c.id}">${c.votes}</span></button>
        <button>💬 ตอบกลับ</button>
      </div>
      ${c.reply?`<div class="comment-reply"><div class="reply-label">สภานักเรียนตอบกลับ</div><p>${c.reply}</p></div>`:''}
    </div>`).join('');
}
function voteComment(id){
  const c=data.comments.find(x=>x.id===id);
  if(c){c.votes++;setData(data);document.getElementById('vote-'+id).textContent=c.votes;showToast('ขอบคุณสำหรับ vote!')}
}
