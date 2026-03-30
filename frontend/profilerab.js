let currentLanguage = 'ru';
let isLoggedIn = false;
let logoBase64 = null;

try {
  const storedUser = JSON.parse(localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user') || 'null');
  if (storedUser?.role === 'employer') {
    window.location.replace('profile.html');
  }
} catch {
}

window.openModal = function(modalId) {
  document.getElementById(modalId).classList.add('active');
  document.body.classList.add('modal-open');
};

window.closeModal = function(modalId) {
  document.getElementById(modalId).classList.remove('active');
  document.body.classList.remove('modal-open');
};

window.switchLoginTab = function(tab) {
  const emailTab = document.getElementById('loginEmailTab');
  const phoneTab = document.getElementById('loginPhoneTab');
  const emailContent = document.getElementById('loginEmailContent');
  const phoneContent = document.getElementById('loginPhoneContent');
  if (tab === 'email') {
    emailTab.classList.add('active');
    phoneTab.classList.remove('active');
    emailContent.classList.add('active');
    phoneContent.classList.remove('active');
  } else {
    phoneTab.classList.add('active');
    emailTab.classList.remove('active');
    phoneContent.classList.add('active');
    emailContent.classList.remove('active');
  }
};

window.handleLogin = function() {
  const email = document.getElementById('loginEmail').value;
  const phone = document.getElementById('loginPhone').value;
  const password = document.getElementById('loginPassword').value;
  if ((!email && !phone) || !password) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все поля' : 'Please fill in all fields');
    return;
  }
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  alert(currentLanguage === 'ru' ? 'Вход выполнен успешно!' : 'Login successful!');
  closeModal('loginModal');
};

window.handleGoogleLogin = function() {
  alert(currentLanguage === 'ru' ? 'Вход через Google' : 'Google login');
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  closeModal('loginModal');
};

window.handleGithubLogin = function() {
  alert(currentLanguage === 'ru' ? 'Вход через GitHub' : 'GitHub login');
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  closeModal('loginModal');
};

function updateAvatarForLoggedIn() {
  const avatar = document.getElementById('userAvatar');
  avatar.classList.remove('guest');
  avatar.innerHTML = '';
  avatar.style.background = 'var(--accent-gradient)';
  avatar.style.fontSize = '18px';
  avatar.style.fontWeight = '600';
  avatar.style.color = 'white';
  avatar.textContent = 'U';
}

function updateAvatarForGuest() {
  const avatar = document.getElementById('userAvatar');
  avatar.classList.add('guest');
  avatar.innerHTML = '<i data-lucide="user" class="avatar-icon"></i>';
  avatar.style.background = '';
  avatar.style.fontSize = '';
  avatar.style.fontWeight = '';
  avatar.style.color = '';
  avatar.textContent = '';
  if (window.lucide) lucide.createIcons();
}

function handleLogout() {
  isLoggedIn = false;
  updateAvatarForGuest();
  alert(currentLanguage === 'ru' ? 'Вы вышли из аккаунта' : 'You have been logged out');
}

document.getElementById('logoFile').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file && file.type.match('image.*')) {
    const reader = new FileReader();
    reader.onload = function(ev) {
      logoBase64 = ev.target.result;
      const preview = document.getElementById('logoPreview');
      preview.innerHTML = `<img src="${logoBase64}" alt="logo">`;
    };
    reader.readAsDataURL(file);
  }
});

document.getElementById('previewBtn').addEventListener('click', function() {
  const companyName = document.getElementById('companyName').value;
  const inn = document.getElementById('inn').value;
  const website = document.getElementById('website').value;
  const corpEmail = document.getElementById('corpEmail').value;
  const phone = document.getElementById('phone').value;
  const address = document.getElementById('address').value;
  const industry = document.getElementById('industry').options[document.getElementById('industry').selectedIndex]?.text;
  const employees = document.getElementById('employees').options[document.getElementById('employees').selectedIndex]?.text;
  const description = document.getElementById('description').value;
  const telegram = document.getElementById('telegram').value;
  const github = document.getElementById('github').value;
  const linkedin = document.getElementById('linkedin').value;
  const youtube = document.getElementById('youtube').value;

  const previewHtml = `
    <div class="preview-company">
      <div class="preview-header">
        <div class="preview-logo">
          ${logoBase64 ? `<img src="${logoBase64}" alt="logo">` : '<i data-lucide="building-2"></i>'}
        </div>
        <div class="preview-title">
          <h2>${companyName || 'Название компании'}</h2>
          ${website ? `<p>${website}</p>` : ''}
        </div>
      </div>

      <div class="preview-section">
        <h3><i data-lucide="info"></i> Основная информация</h3>
        ${inn ? `<p><strong>ИНН:</strong> ${inn}</p>` : ''}
        ${industry ? `<p><strong>Отрасль:</strong> ${industry}</p>` : ''}
        ${employees ? `<p><strong>Сотрудников:</strong> ${employees}</p>` : ''}
      </div>

      <div class="preview-section">
        <h3><i data-lucide="mail"></i> Контакты</h3>
        ${corpEmail ? `<p><strong>Email:</strong> ${corpEmail}</p>` : ''}
        ${phone ? `<p><strong>Телефон:</strong> ${phone}</p>` : ''}
        ${address ? `<p><strong>Адрес:</strong> ${address}</p>` : ''}
      </div>

      ${description ? `
      <div class="preview-section">
        <h3><i data-lucide="file-text"></i> О компании</h3>
        <p>${description}</p>
      </div>
      ` : ''}

      <div class="preview-section">
        <h3><i data-lucide="share-2"></i> Социальные сети</h3>
        ${telegram ? `<p><strong>Telegram:</strong> <a href="${telegram}" target="_blank" style="color: var(--accent-primary);">${telegram}</a></p>` : ''}
        ${github ? `<p><strong>GitHub:</strong> <a href="${github}" target="_blank" style="color: var(--accent-primary);">${github}</a></p>` : ''}
        ${linkedin ? `<p><strong>LinkedIn:</strong> <a href="${linkedin}" target="_blank" style="color: var(--accent-primary);">${linkedin}</a></p>` : ''}
        ${youtube ? `<p><strong>YouTube:</strong> <a href="${youtube}" target="_blank" style="color: var(--accent-primary);">${youtube}</a></p>` : ''}
      </div>
    </div>
  `;

  document.getElementById('previewContent').innerHTML = previewHtml;
  if (window.lucide) lucide.createIcons();
  openModal('previewModal');
});

document.getElementById('companyForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const required = ['companyName', 'corpEmail'];
  let valid = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });

  if (!valid) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все обязательные поля' : 'Please fill all required fields');
    return;
  }

  const companyData = {
    companyName: document.getElementById('companyName').value,
    inn: document.getElementById('inn').value,
    website: document.getElementById('website').value,
    corpEmail: document.getElementById('corpEmail').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    industry: document.getElementById('industry').value,
    employees: document.getElementById('employees').value,
    description: document.getElementById('description').value,
    telegram: document.getElementById('telegram').value,
    github: document.getElementById('github').value,
    linkedin: document.getElementById('linkedin').value,
    youtube: document.getElementById('youtube').value,
    logo: logoBase64,
    date: new Date().toISOString()
  };

  let companies = JSON.parse(localStorage.getItem('companyProfiles') || '[]');
  companies.push(companyData);
  localStorage.setItem('companyProfiles', JSON.stringify(companies));

  alert(currentLanguage === 'ru' ? 'Профиль компании успешно сохранён!' : 'Company profile saved successfully!');
  
});

document.getElementById('langRu').addEventListener('click', () => {
  document.getElementById('langRu').classList.add('active');
  document.getElementById('langEn').classList.remove('active');
  currentLanguage = 'ru';
});
document.getElementById('langEn').addEventListener('click', () => {
  document.getElementById('langEn').classList.add('active');
  document.getElementById('langRu').classList.remove('active');
  currentLanguage = 'en';
});

document.getElementById('chatButton').addEventListener('click', () => {
  alert(currentLanguage === 'ru' ? 'Чат соискателей откроется позже' : 'Chat will be available soon');
});
document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));

const avatar = document.getElementById('userAvatar');
const dropdown = document.getElementById('userDropdown');
avatar.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdown.classList.toggle('active');
});
document.addEventListener('click', () => dropdown.classList.remove('active'));
dropdown.addEventListener('click', e => e.stopPropagation());

document.getElementById('profileMenuItem').addEventListener('click', () => {
  window.location.href = 'профиль.html';
});
document.getElementById('settingsMenuItem').addEventListener('click', () => {
  window.location.href = 'profile.html?tab=settings';
});
document.getElementById('logoutMenuItem').addEventListener('click', () => { handleLogout(); dropdown.classList.remove('active'); });

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) {
      closeModal(this.id);
    }
  });
});

updateAvatarForGuest();

const style = document.createElement('style');
style.textContent = `
  .error {
    border-color: var(--danger) !important;
    box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
  }
`;
document.head.appendChild(style);
