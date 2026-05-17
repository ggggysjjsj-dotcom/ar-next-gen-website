let data = {};
let currentSection = 'dashboard';
let currentEditingId = null;
let currentSocials = [];
let base64Image = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    data = getData(); // From data.js
    
    // Setup Sidebar Nav
    document.querySelectorAll('.nav-item').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            el.classList.add('active');
            
            const section = el.getAttribute('data-section');
            currentSection = section;
            document.getElementById('page-title').textContent = el.textContent.split(' ')[1];
            renderSection();
        });
    });
});

// ===== AUTH =====
function tryAdminLogin() {
    const p = document.getElementById('admin-pass').value;
    if (p === 'admin') {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-app').style.display = 'grid';
        showToast('เข้าสู่ระบบสำเร็จ');
        renderSection();
    } else {
        showToast('รหัสผ่านไม่ถูกต้อง');
    }
}

function logoutAdmin() {
    document.getElementById('admin-app').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('admin-pass').value = '';
}

// ===== RENDER =====
function renderSection() {
    const content = document.getElementById('admin-content');
    switch (currentSection) {
        case 'dashboard': content.innerHTML = renderDashboard(); break;
        case 'members': content.innerHTML = renderMembers(); break;
        case 'policies': content.innerHTML = renderPolicies(); break;
        case 'comments': content.innerHTML = renderComments(); break;
        case 'settings': content.innerHTML = renderSettings(); break;
    }
}

function renderDashboard() {
    return `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value">${data.members.length}</div>
                <div class="stat-label">สมาชิกทั้งหมด</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${data.policies.length}</div>
                <div class="stat-label">นโยบายทั้งหมด</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${data.comments.length}</div>
                <div class="stat-label">ความคิดเห็น</div>
            </div>
        </div>
        <div class="glass-panel" style="padding: 24px;">
            <h3 style="margin-bottom: 16px;">ภาพรวมระบบ</h3>
            <p style="color: var(--text2);">ยินดีต้อนรับสู่ระบบจัดการหลังบ้าน AR NEXT GEN ข้อมูลทั้งหมดที่คุณแก้ไขที่นี่จะถูกเชื่อมโยงและอัปเดตไปยังหน้าเว็บไซต์หลักโดยอัตโนมัติ</p>
        </div>
    `;
}

// ===== MEMBERS =====
function renderMembers() {
    return `
        <div class="admin-toolbar">
            <div style="color: var(--text2)">จัดการโปรไฟล์สมาชิก และช่องทางการติดต่อ</div>
            <button class="btn btn-primary" onclick="openMemberModal()">+ เพิ่มสมาชิกใหม่</button>
        </div>
        <div class="table-container">
            <table>
                <thead>
                    <tr><th>ชื่อ-นามสกุล</th><th>ตำแหน่ง</th><th>หมวด</th><th>การติดต่อ</th><th>จัดการ</th></tr>
                </thead>
                <tbody>
                    ${data.members.map(m => `
                        <tr>
                            <td>
                                <div style="display:flex;align-items:center;gap:12px">
                                    <img src="../${m.img}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;background:#333;">
                                    <div>
                                        <div style="font-weight:500">${m.fullname}</div>
                                        <div style="font-size:0.8rem;color:var(--text2)">${m.nickname}</div>
                                    </div>
                                </div>
                            </td>
                            <td>${m.position}</td>
                            <td><span class="badge badge-green">${m.category}</span></td>
                            <td>${(m.socials || []).length} ช่องทาง</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn btn-outline btn-small" onclick="openMemberModal(${m.id})">แก้ไข</button>
                                    <button class="btn btn-danger btn-small" onclick="deleteItem('members', ${m.id})">ลบ</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openMemberModal(id = null) {
    currentEditingId = id;
    let m = id ? data.members.find(x => x.id === id) : null;
    
    // Initialize social links for editing
    currentSocials = m && m.socials ? [...m.socials] : [];
    base64Image = m ? `../${m.img}` : ''; // Store initial image path

    const modalHtml = `
        <div class="modal">
            <button class="close-btn" onclick="closeModal()">✕</button>
            <h3>${m ? 'แก้ไขโปรไฟล์สมาชิก' : 'เพิ่มสมาชิกใหม่'}</h3>
            
            <div class="form-group" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>
                    <label>อัปโหลดรูปภาพ (1:1 แนะนำ)</label>
                    <div class="img-upload-container">
                        <div class="img-preview" id="member-img-preview">
                            ${base64Image ? `<img src="${base64Image}">` : '<span>ไม่มีรูป</span>'}
                        </div>
                        <div>
                            <input type="file" id="member-img-upload" accept="image/*" style="display:none" onchange="handleImageUpload(event)">
                            <button class="btn btn-outline btn-small" onclick="document.getElementById('member-img-upload').click()">เลือกรูปภาพ</button>
                            <div style="font-size:0.75rem;color:var(--text2);margin-top:8px">รองรับ JPG, PNG สูงสุด 2MB</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div class="form-group"><label>ชื่อเล่น</label><input id="m-nick" value="${m ? m.nickname : ''}" placeholder="เช่น มุก"></div>
                <div class="form-group"><label>ชื่อ-นามสกุลจริง</label><input id="m-full" value="${m ? m.fullname : ''}" placeholder="เช่น มุกตาภา แสงทอง"></div>
            </div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div class="form-group"><label>ตำแหน่งทางการ</label><input id="m-pos" value="${m ? m.position : ''}" placeholder="เช่น รองประธานฝ่ายกิจกรรม"></div>
                <div class="form-group">
                    <label>หมวดหมู่ (จัดกลุ่มในหน้าเว็บ)</label>
                    <select id="m-cat">
                        ${data.memberCategories.slice(1).map(c => `<option ${m && m.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                </div>
            </div>

            <div class="form-group"><label>หน้าที่หลัก</label><input id="m-role" value="${m ? m.role : ''}" placeholder="บทบาทหน้าที่แบบย่อ"></div>
            <div class="form-group"><label>ประวัติย่อ</label><textarea id="m-bio" placeholder="เขียนแนะนำตัวสั้นๆ...">${m ? m.bio : ''}</textarea></div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div class="form-group"><label>ทักษะ (คั่นด้วยลูกน้ำ)</label><input id="m-skills" value="${m ? m.skills.join(', ') : ''}" placeholder="เช่น ภาวะผู้นำ, การสื่อสาร"></div>
                <div class="form-group"><label>จุดเด่น</label><input id="m-strengths" value="${m ? m.strengths : ''}" placeholder="เช่น ทำงานเก่ง เข้าถึงง่าย"></div>
            </div>

            <div class="form-group" style="background: rgba(0,0,0,0.2); padding: 16px; border-radius: 8px; border: 1px solid var(--border);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px;">
                    <label style="margin:0; font-weight:500; color:var(--text)">ช่องทางการติดต่อ (Social Links)</label>
                    <button class="btn btn-outline btn-small" onclick="addSocialRow()">+ เพิ่มช่องทาง</button>
                </div>
                <div id="socials-container">
                    ${renderSocialRows()}
                </div>
            </div>

            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="saveMember()">บันทึกข้อมูล</button>
            </div>
        </div>
    `;
    
    document.getElementById('modal-overlay').innerHTML = modalHtml;
    document.getElementById('modal-overlay').classList.add('open');
}

// Image Upload Handler (FileReader)
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            showToast('ไฟล์ขนาดใหญ่เกินไป (รองรับไม่เกิน 2MB)');
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            base64Image = e.target.result;
            document.getElementById('member-img-preview').innerHTML = `<img src="${base64Image}">`;
        };
        reader.readAsDataURL(file);
    }
}

// Social Links Dynamic Form
function renderSocialRows() {
    if (currentSocials.length === 0) return '<div style="color:var(--text2);font-size:0.85rem;text-align:center;padding:12px 0;">ยังไม่มีช่องทางการติดต่อ</div>';
    
    return currentSocials.map((s, index) => `
        <div class="social-link-row">
            <select onchange="updateSocialPlatform(${index}, this.value)">
                ${Object.keys(PLATFORMS).map(k => `<option value="${k}" ${s.platform === k ? 'selected' : ''}>${PLATFORMS[k].name}</option>`).join('')}
            </select>
            <input type="text" value="${s.url}" placeholder="URL เช่น https://..." onchange="updateSocialUrl(${index}, this.value)">
            <button class="btn btn-danger btn-small" onclick="removeSocialRow(${index})" style="padding: 10px;">✕</button>
        </div>
    `).join('');
}

function addSocialRow() {
    currentSocials.push({ platform: 'facebook', url: '' });
    document.getElementById('socials-container').innerHTML = renderSocialRows();
}

function removeSocialRow(index) {
    currentSocials.splice(index, 1);
    document.getElementById('socials-container').innerHTML = renderSocialRows();
}

function updateSocialPlatform(index, value) { currentSocials[index].platform = value; }
function updateSocialUrl(index, value) { currentSocials[index].url = value; }

function saveMember() {
    const obj = {
        nickname: document.getElementById('m-nick').value.trim(),
        fullname: document.getElementById('m-full').value.trim(),
        position: document.getElementById('m-pos').value.trim(),
        category: document.getElementById('m-cat').value,
        role: document.getElementById('m-role').value.trim(),
        bio: document.getElementById('m-bio').value.trim(),
        skills: document.getElementById('m-skills').value.split(',').map(s => s.trim()).filter(Boolean),
        strengths: document.getElementById('m-strengths').value.trim(),
        socials: currentSocials.filter(s => s.url.trim() !== ''), // Only save valid urls
        img: base64Image.startsWith('data:image') ? base64Image : (base64Image.replace('../', '') || 'images/member-1.png')
    };
    
    if (!obj.fullname || !obj.nickname) { showToast('กรุณากรอกชื่อ'); return; }

    if (currentEditingId) {
        const index = data.members.findIndex(x => x.id === currentEditingId);
        if (index >= 0) {
            obj.id = currentEditingId;
            data.members[index] = obj;
        }
    } else {
        obj.id = Date.now();
        data.members.push(obj);
    }
    
    setData(data);
    closeModal();
    renderSection();
    showToast('บันทึกข้อมูลสมาชิกสำเร็จ');
}

// ===== POLICIES =====
function renderPolicies() {
    return `
        <div class="admin-toolbar">
            <div style="color: var(--text2)">จัดการนโยบายสภา</div>
            <button class="btn btn-primary" onclick="openPolicyModal()">+ เพิ่มนโยบาย</button>
        </div>
        <div class="table-container">
            <table>
                <thead>
                    <tr><th>ชื่อนโยบาย</th><th>หมวดหมู่</th><th>คำอธิบาย</th><th>จัดการ</th></tr>
                </thead>
                <tbody>
                    ${data.policies.map(p => `
                        <tr>
                            <td style="font-weight:500">${p.title}</td>
                            <td><span class="badge badge-green">${p.category}</span></td>
                            <td style="color:var(--text2);font-size:0.9rem;max-width:300px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.desc}</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn btn-outline btn-small" onclick="openPolicyModal(${p.id})">แก้ไข</button>
                                    <button class="btn btn-danger btn-small" onclick="deleteItem('policies', ${p.id})">ลบ</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function openPolicyModal(id = null) {
    currentEditingId = id;
    let p = id ? data.policies.find(x => x.id === id) : null;
    base64Image = p ? `../${p.img}` : '';
    
    const modalHtml = `
        <div class="modal">
            <button class="close-btn" onclick="closeModal()">✕</button>
            <h3>${p ? 'แก้ไขนโยบาย' : 'เพิ่มนโยบายใหม่'}</h3>
            
            <div class="form-group">
                <label>อัปโหลดรูปภาพ</label>
                <div class="img-upload-container">
                    <div class="img-preview" id="policy-img-preview" style="width:200px;height:120px">
                        ${base64Image ? `<img src="${base64Image}">` : '<span>ไม่มีรูป</span>'}
                    </div>
                    <div>
                        <input type="file" id="policy-img-upload" accept="image/*" style="display:none" onchange="handlePolicyImageUpload(event)">
                        <button class="btn btn-outline btn-small" onclick="document.getElementById('policy-img-upload').click()">เลือกรูปภาพ</button>
                        <div style="font-size:0.75rem;color:var(--text2);margin-top:8px">รองรับ JPG, PNG สูงสุด 2MB</div>
                    </div>
                </div>
            </div>
            
            <div class="form-group"><label>ชื่อนโยบาย</label><input id="p-title" value="${p ? p.title : ''}"></div>
            <div class="form-group"><label>หมวดหมู่</label>
                <select id="p-cat">${data.categories.slice(1).map(c => `<option ${p && p.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
            </div>
            <div class="form-group"><label>รายละเอียดนโยบาย</label><textarea id="p-desc">${p ? p.desc : ''}</textarea></div>
            <div class="form-group"><label>ทำเพื่ออะไร?</label><textarea id="p-purpose">${p && p.purpose ? p.purpose : ''}</textarea></div>
            <div class="form-group"><label>นักเรียนได้ประโยชน์อะไร?</label><textarea id="p-benefits">${p && p.benefits ? p.benefits : ''}</textarea></div>
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="savePolicy()">บันทึกข้อมูล</button>
            </div>
        </div>
    `;
    document.getElementById('modal-overlay').innerHTML = modalHtml;
    document.getElementById('modal-overlay').classList.add('open');
}

function handlePolicyImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) { showToast('ไฟล์ขนาดใหญ่เกินไป (รองรับไม่เกิน 2MB)'); return; }
        const reader = new FileReader();
        reader.onload = function(e) {
            base64Image = e.target.result;
            document.getElementById('policy-img-preview').innerHTML = `<img src="${base64Image}">`;
        };
        reader.readAsDataURL(file);
    }
}

function savePolicy() {
    const obj = {
        title: document.getElementById('p-title').value.trim(),
        category: document.getElementById('p-cat').value,
        desc: document.getElementById('p-desc').value.trim(),
        purpose: document.getElementById('p-purpose').value.trim(),
        benefits: document.getElementById('p-benefits').value.trim(),
        img: base64Image.startsWith('data:image') ? base64Image : (base64Image.replace('../', '') || 'images/flower-accent.png')
    };
    if (!obj.title) return showToast('กรุณากรอกชื่อนโยบาย');
    
    if (currentEditingId) {
        const idx = data.policies.findIndex(x => x.id === currentEditingId);
        if (idx >= 0) { obj.id = currentEditingId; data.policies[idx] = obj; }
    } else {
        obj.id = Date.now(); data.policies.push(obj);
    }
    setData(data); closeModal(); renderSection(); showToast('บันทึกนโยบายสำเร็จ');
}

// ===== COMMENTS =====
function renderComments() {
    return `
        <div class="admin-toolbar"><div style="color: var(--text2)">ความคิดเห็นจากนักเรียน (เรียงตามล่าสุด)</div></div>
        <div style="display:flex;flex-direction:column;gap:16px;">
            ${data.comments.map(c => `
                <div class="glass-panel" style="padding:20px;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
                        <div>
                            <span style="font-weight:600;font-size:1.1rem;margin-right:8px">${c.user}</span>
                            <span style="color:var(--text2);font-size:0.85rem">${c.date} · 👍 ${c.votes} โหวต</span>
                        </div>
                        <button class="btn btn-danger btn-small" onclick="deleteItem('comments', ${c.id})">ลบ</button>
                    </div>
                    <p style="font-size:1.05rem;line-height:1.6;margin-bottom:16px;">${c.text}</p>
                    
                    <div style="background:rgba(0,0,0,0.2);padding:16px;border-radius:8px;border-left:3px solid var(--green)">
                        <div style="color:var(--green);font-size:0.85rem;margin-bottom:8px;font-weight:500;">การตอบกลับจากสภา:</div>
                        ${c.reply ? `
                            <p style="margin-bottom:12px;">${c.reply}</p>
                            <button class="btn btn-outline btn-small" onclick="openReplyModal(${c.id})">แก้ไขคำตอบ</button>
                        ` : `
                            <button class="btn btn-outline btn-small" onclick="openReplyModal(${c.id})">เขียนตอบกลับ</button>
                        `}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function openReplyModal(id) {
    currentEditingId = id;
    const c = data.comments.find(x => x.id === id);
    if (!c) return;
    
    const modalHtml = `
        <div class="modal">
            <button class="close-btn" onclick="closeModal()">✕</button>
            <h3>ตอบกลับความคิดเห็น</h3>
            <div style="padding:16px;background:rgba(255,255,255,0.05);border-radius:8px;margin-bottom:20px;">
                <strong style="color:var(--text2);font-size:0.85rem">ความคิดเห็นต้นทาง:</strong>
                <p style="margin-top:8px;">"${c.text}"</p>
            </div>
            <div class="form-group">
                <label>ข้อความตอบกลับในนามสภานักเรียน</label>
                <textarea id="c-reply" placeholder="ขอบคุณสำหรับความคิดเห็น...">${c.reply || ''}</textarea>
            </div>
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal()">ยกเลิก</button>
                <button class="btn btn-primary" onclick="saveReply()">ตอบกลับ</button>
            </div>
        </div>
    `;
    document.getElementById('modal-overlay').innerHTML = modalHtml;
    document.getElementById('modal-overlay').classList.add('open');
}

function saveReply() {
    const replyText = document.getElementById('c-reply').value.trim();
    if (!replyText) return showToast('กรุณาพิมพ์ข้อความตอบกลับ');
    
    const c = data.comments.find(x => x.id === currentEditingId);
    if (c) {
        c.reply = replyText;
        setData(data); closeModal(); renderSection(); showToast('ตอบกลับสำเร็จ');
    }
}

// ===== SETTINGS =====
function renderSettings() {
    return `
        <div class="admin-toolbar">
            <div style="color: var(--text2)">ตั้งค่าการแสดงผลส่วนกลาง</div>
        </div>
        <div class="glass-card" style="max-width:600px">
            <h3 style="margin-bottom:20px">ช่องทางการติดต่อส่วนกลางของสภา</h3>
            <p style="color:var(--text2);font-size:.85rem;margin-bottom:20px">ลิงก์เหล่านี้จะแสดงที่หน้าแรกบริเวณส่วนแนะนำ (Hero) และสามารถนำไปแสดงในส่วนอื่น ๆ ได้</p>
            
            <div id="global-socials-list" style="margin-bottom:20px;display:flex;flex-direction:column;gap:12px">
                ${(data.settings?.councilSocials || []).map((s, i) => `
                    <div style="display:flex;gap:12px">
                        <select class="s-plat" data-index="${i}" style="width:140px">
                            ${Object.keys(PLATFORMS).map(k => `<option value="${k}" ${s.platform===k?'selected':''}>${PLATFORMS[k].name}</option>`).join('')}
                        </select>
                        <input type="text" class="s-url" data-index="${i}" value="${s.url}" placeholder="URL (เช่น https://facebook.com/...)" style="flex:1">
                        <button class="btn btn-danger btn-small" onclick="removeGlobalSocial(${i})">ลบ</button>
                    </div>
                `).join('')}
            </div>
            
            <button class="btn btn-outline btn-small" onclick="addGlobalSocial()" style="margin-bottom:24px">+ เพิ่มช่องทาง</button>
            
            <div style="border-top:1px solid var(--glass-b);padding-top:20px;display:flex;justify-content:flex-end">
                <button class="btn btn-primary" onclick="saveGlobalSettings()">บันทึกการตั้งค่า</button>
            </div>
        </div>
    `;
}

function addGlobalSocial() {
    if(!data.settings) data.settings = { councilSocials: [] };
    if(!data.settings.councilSocials) data.settings.councilSocials = [];
    data.settings.councilSocials.push({platform:'facebook', url:''});
    renderSection();
}

function removeGlobalSocial(index) {
    if(data.settings && data.settings.councilSocials) {
        data.settings.councilSocials.splice(index, 1);
        renderSection();
    }
}

function saveGlobalSettings() {
    if(!data.settings) data.settings = { councilSocials: [] };
    const socials = [];
    document.querySelectorAll('.s-plat').forEach((select, i) => {
        const urlInput = document.querySelector(`.s-url[data-index="${i}"]`);
        if(urlInput && urlInput.value.trim()) {
            socials.push({ platform: select.value, url: urlInput.value.trim() });
        }
    });
    data.settings.councilSocials = socials;
    setData(data);
    showToast('บันทึกการตั้งค่าสำเร็จ');
}

// ===== UTILS =====
function deleteItem(type, id) {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้? การกระทำนี้ไม่สามารถย้อนกลับได้')) {
        data[type] = data[type].filter(x => x.id !== id);
        setData(data);
        renderSection();
        showToast('ลบรายการสำเร็จ');
    }
}

function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}
