(function () {
    'use strict';

    const dictionary = {
        zh: {
            welcomeTitle: '今天身體有不舒服嗎？',
            welcomeText: '若有新的症狀，請使用下方快速判斷；藥物與飲食請直接使用底部功能列。',
            tasks: [
                ['alert', '🩺', '我今天不舒服', '判斷何時需要求助']
            ],
            close: '返回首頁選項',
            checkTitle: '今天的症狀是哪一種？',
            checkText: '請選最接近目前狀況的一項。這不是診斷，若您覺得情況危急，請立即求助。',
            checkButtons: ['嚴重喘、胸痛、嘴唇發紫或意識改變', '比平常更喘、水腫變多、無法平躺或體重突然增加', '沒有新的不舒服，狀況和平常差不多'],
            checkResults: [
                '這可能是緊急警訊。請立即撥打 119 或前往急診，不要自行開車。',
                '今天請聯絡醫療團隊或藥師，確認是否需要提早回診或調整照護計畫。藥物請勿自行增減。',
                '請依醫囑服藥並持續觀察體重、呼吸與水腫；若出現新的變化，請重新評估。'
            ],
            lookupTitle: '想查哪一類？',
            lookupText: '選擇後會直接前往原有的查詢功能。',
            meds: '查藥物', diet: '查食物',
            savedTitle: '已載入上次資料',
            updated: '資料更新日期：',
            inherited: '已沿用原網站儲存在這支手機的資料',
            edit: '修改我的資料',
            showResult: '查看腎功能結果',
            finish: '完成，顯示結果',
            cancel: '暫時收起',
            incomplete: '請先完成所有基本資料，系統才會顯示 CKD 矩陣及風險卡。',
            ageUnit: '歲', profileLabels: { sex: '性別', dm: '糖尿病', hf: '心衰竭' }
        },
        en: {
            welcomeTitle: 'Do you feel unwell today?', welcomeText: 'Use the quick check for new symptoms. Use the bottom menu for medicines and food.',
            tasks: [['alert','🩺','I feel unwell today','Know when to seek help']],
            close: 'Back to home choices', checkTitle: 'Which best describes today?', checkText: 'Choose the closest option. This is not a diagnosis. Get urgent help if the situation feels critical.',
            checkButtons: ['Severe breathlessness, chest pain, blue lips or confusion','More breathless, more swollen, unable to lie flat or sudden weight gain','No new symptoms; about the same as usual'],
            checkResults: ['These may be emergency warning signs. Call your local emergency number or go to the emergency department now. Do not drive yourself.','Contact your care team or pharmacist today to ask whether earlier review is needed. Do not change medicines on your own.','Continue medicines as directed and watch weight, breathing and swelling. Recheck if anything changes.'],
            lookupTitle:'What would you like to check?',lookupText:'Choose an item to open the existing search tool.',meds:'Check medicines',diet:'Check foods',savedTitle:'Previous information loaded',updated:'Last updated: ',inherited:'Using information already saved on this device',edit:'Edit my information',showResult:'View kidney result',finish:'Done — show result',cancel:'Hide for now',incomplete:'Complete the basic information to display the CKD matrix and risk card.',ageUnit:'y/o',profileLabels:{sex:'Sex',dm:'Diabetes',hf:'Heart failure'}
        },
        id: {
            welcomeTitle:'Apakah Anda merasa tidak sehat hari ini?',welcomeText:'Gunakan pemeriksaan cepat untuk keluhan baru. Gunakan menu bawah untuk obat dan makanan.',
            tasks:[['alert','🩺','Saya merasa tidak sehat hari ini','Ketahui kapan harus mencari bantuan']],
            close:'Kembali ke pilihan utama',checkTitle:'Mana yang paling sesuai hari ini?',checkText:'Pilih kondisi yang paling mendekati. Ini bukan diagnosis. Cari bantuan segera bila terasa gawat.',
            checkButtons:['Sesak berat, nyeri dada, bibir kebiruan, atau bingung','Lebih sesak, lebih bengkak, tidak bisa berbaring, atau berat badan naik mendadak','Tidak ada keluhan baru; kondisi seperti biasanya'],
            checkResults:['Ini mungkin tanda bahaya. Hubungi layanan darurat atau segera ke IGD. Jangan menyetir sendiri.','Hubungi tim perawatan atau apoteker hari ini. Jangan mengubah obat sendiri.','Minum obat sesuai petunjuk dan pantau berat badan, napas, serta bengkak. Periksa kembali bila ada perubahan.'],
            lookupTitle:'Apa yang ingin diperiksa?',lookupText:'Pilih untuk membuka fungsi pencarian yang sudah ada.',meds:'Periksa obat',diet:'Periksa makanan',savedTitle:'Data sebelumnya telah dimuat',updated:'Terakhir diperbarui: ',inherited:'Menggunakan data yang tersimpan di perangkat ini',edit:'Ubah data saya',showResult:'Lihat hasil ginjal',finish:'Selesai — tampilkan hasil',cancel:'Sembunyikan sementara',incomplete:'Lengkapi data dasar untuk menampilkan matriks CKD dan kartu risiko.',ageUnit:'tahun',profileLabels:{sex:'Jenis kelamin',dm:'Diabetes',hf:'Gagal jantung'}
        },
        vi: {
            welcomeTitle:'Hôm nay bạn có thấy không khỏe không?',welcomeText:'Dùng kiểm tra nhanh khi có triệu chứng mới. Dùng menu dưới để tra thuốc và thực phẩm.',
            tasks:[['alert','🩺','Hôm nay tôi không khỏe','Biết khi nào cần trợ giúp']],
            close:'Quay lại lựa chọn chính',checkTitle:'Tình trạng nào gần nhất hôm nay?',checkText:'Chọn mục gần nhất. Đây không phải chẩn đoán. Hãy tìm trợ giúp ngay nếu cảm thấy nguy cấp.',
            checkButtons:['Khó thở nặng, đau ngực, môi tím hoặc lú lẫn','Khó thở hơn, phù nhiều hơn, không nằm được hoặc tăng cân đột ngột','Không có triệu chứng mới; gần giống ngày thường'],
            checkResults:['Đây có thể là dấu hiệu cấp cứu. Hãy gọi cấp cứu hoặc đến khoa cấp cứu ngay. Không tự lái xe.','Hãy liên hệ đội ngũ chăm sóc hoặc dược sĩ trong hôm nay. Không tự ý thay đổi thuốc.','Tiếp tục dùng thuốc theo hướng dẫn và theo dõi cân nặng, hô hấp, phù. Đánh giá lại nếu có thay đổi.'],
            lookupTitle:'Bạn muốn tra cứu gì?',lookupText:'Chọn để mở chức năng tra cứu hiện có.',meds:'Tra thuốc',diet:'Tra thực phẩm',savedTitle:'Đã tải thông tin lần trước',updated:'Cập nhật lần cuối: ',inherited:'Đang dùng dữ liệu đã lưu trên thiết bị này',edit:'Sửa thông tin',showResult:'Xem kết quả thận',finish:'Hoàn tất — xem kết quả',cancel:'Tạm ẩn',incomplete:'Hãy hoàn tất thông tin cơ bản để xem ma trận CKD và thẻ nguy cơ.',ageUnit:'tuổi',profileLabels:{sex:'Giới tính',dm:'Tiểu đường',hf:'Suy tim'}
        }
    };

    function getLanguage() {
        const lang = (document.documentElement.lang || 'zh').toLowerCase();
        if (lang.startsWith('en')) return 'en';
        if (lang.startsWith('id')) return 'id';
        if (lang.startsWith('vi') || lang.startsWith('vn')) return 'vi';
        return 'zh';
    }

    const t = dictionary[getLanguage()];
    const PROFILE_DATE_KEY = 'kidney_care_profile_updated_at';
    let profileFields;
    let profileSummary;
    let taskPanel;
    let profileContainer;

    function escapeText(value) {
        return String(value || '').replace(/[&<>'"]/g, function (char) {
            return ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'})[char];
        });
    }

    function inputValue(id) {
        return document.getElementById(id)?.value || '';
    }

    function selectedText(id) {
        const element = document.getElementById(id);
        if (!element) return '';
        if (element.tagName === 'SELECT') return element.options[element.selectedIndex]?.text || '';
        return element.parentElement?.querySelector('.option-btn.active')?.innerText.replace(/\s+/g, ' ').trim() || '';
    }

    function isProfileComplete() {
        return ['kfre-age','kfre-sex','kfre-egfr','kfre-uacr','kfre-dm','kfre-hf'].every(function (id) {
            return inputValue(id) !== '';
        });
    }

    function profileDescription() {
        const items = [
            (inputValue('kfre-age') ? inputValue('kfre-age') + ' ' + (t.ageUnit || '') : ''),
            selectedText('kfre-egfr'),
            'UACR ' + ({'10':'A1','150':'A2','500':'A3'}[inputValue('kfre-uacr')] || ''),
            t.profileLabels.dm + '：' + selectedText('kfre-dm'),
            t.profileLabels.hf + '：' + selectedText('kfre-hf')
        ];
        return items.filter(Boolean).map(escapeText).join('｜');
    }

    function refreshProfileSummary() {
        if (!profileSummary) return;
        const complete = isProfileComplete();
        profileSummary.hidden = !complete;
        if (!complete) return;
        profileContainer.hidden = false;
        profileSummary.querySelector('.profile-summary-line').innerHTML = profileDescription();
        const savedDate = localStorage.getItem(PROFILE_DATE_KEY);
        const dateText = savedDate ? t.updated + new Intl.DateTimeFormat(document.documentElement.lang || undefined).format(new Date(savedDate)) : t.inherited;
        profileSummary.querySelector('.profile-summary-date').textContent = dateText;
    }

    function showProfileFields(message) {
        profileContainer.hidden = false;
        profileFields.hidden = false;
        const note = profileFields.querySelector('.profile-form-note');
        note.textContent = message || '';
        profileFields.scrollIntoView({block:'start'});
    }

    function finishProfile() {
        if (!isProfileComplete()) {
            showProfileFields(t.incomplete);
            return;
        }
        localStorage.setItem(PROFILE_DATE_KEY, new Date().toISOString());
        refreshProfileSummary();
        profileFields.hidden = true;
        document.getElementById('unified-result')?.scrollIntoView({block:'start'});
    }

    function buildProfile(card) {
        profileContainer = card;
        const result = card.querySelector('#unified-result');
        if (!result) return;
        profileFields = document.createElement('div');
        profileFields.className = 'profile-fields';
        while (card.firstElementChild && card.firstElementChild !== result) profileFields.appendChild(card.firstElementChild);

        const completeRow = document.createElement('div');
        completeRow.className = 'profile-complete-row';
        completeRow.innerHTML = '<div class="profile-form-note" role="status"></div><button type="button" class="profile-action-button">' + escapeText(t.finish) + '</button><button type="button" class="profile-action-button secondary">' + escapeText(t.cancel) + '</button>';
        completeRow.children[1].addEventListener('click', finishProfile);
        completeRow.children[2].addEventListener('click', function () {
            if (isProfileComplete()) profileFields.hidden = true;
            else showProfileFields(t.incomplete);
        });
        profileFields.appendChild(completeRow);

        profileSummary = document.createElement('section');
        profileSummary.className = 'profile-summary-card';
        profileSummary.hidden = true;
        profileSummary.innerHTML = '<h2>✓ ' + escapeText(t.savedTitle) + '</h2><div class="profile-summary-line"></div><div class="profile-summary-date"></div><div class="profile-summary-actions"><button type="button" class="profile-action-button secondary">' + escapeText(t.edit) + '</button></div>';
        profileSummary.querySelector('button').addEventListener('click', function () { showProfileFields(''); });

        card.insertBefore(profileSummary, result);
        card.insertBefore(profileFields, result);
        refreshProfileSummary();
        profileFields.hidden = isProfileComplete();
        profileContainer.hidden = false;
    }

    function buildTaskHub(home, profileCard) {
        const hub = document.createElement('section');
        hub.className = 'patient-home-intro';
        hub.innerHTML = '<h2>' + escapeText(t.welcomeTitle) + '</h2><p>' + escapeText(t.welcomeText) + '</p><div class="patient-task-grid"></div>';
        const grid = hub.querySelector('.patient-task-grid');
        t.tasks.forEach(function (task) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'patient-task-button task-' + task[0];
            button.innerHTML = '<span class="patient-task-icon">' + task[1] + '</span><span class="patient-task-copy">' + escapeText(task[2]) + '<small>' + escapeText(task[3]) + '</small></span><span class="patient-task-arrow">›</span>';
            button.addEventListener('click', function () { openTask(task[0]); });
            grid.appendChild(button);
        });
        taskPanel = document.createElement('section');
        taskPanel.className = 'patient-task-panel';
        taskPanel.hidden = true;
        home.insertBefore(hub, profileCard);
        home.insertBefore(taskPanel, profileCard);
    }

    function closeTaskPanel() {
        taskPanel.hidden = true;
        document.querySelector('.patient-home-intro')?.scrollIntoView({block:'start'});
    }

    function openTask(kind) {
        if (kind === 'kidney') {
            taskPanel.hidden = true;
            if (isProfileComplete()) {
                profileFields.hidden = true;
                profileSummary.scrollIntoView({block:'start'});
            } else {
                showProfileFields(t.incomplete);
            }
            return;
        }
        taskPanel.hidden = false;
        if (kind === 'lookup') {
            taskPanel.innerHTML = '<h2>' + escapeText(t.lookupTitle) + '</h2><p>' + escapeText(t.lookupText) + '</p><div class="patient-panel-actions"><button type="button" class="patient-panel-button" data-tab="meds">💊 ' + escapeText(t.meds) + '</button><button type="button" class="patient-panel-button" data-tab="diet">🥦 ' + escapeText(t.diet) + '</button><button type="button" class="patient-panel-button secondary" data-close>' + escapeText(t.close) + '</button></div>';
            taskPanel.querySelectorAll('[data-tab]').forEach(function (button) { button.addEventListener('click', function () { window.switchTab(button.dataset.tab); }); });
        } else {
            taskPanel.innerHTML = '<h2>' + escapeText(t.checkTitle) + '</h2><p>' + escapeText(t.checkText) + '</p><div class="patient-panel-actions"><button type="button" class="patient-panel-button danger" data-status="red">' + escapeText(t.checkButtons[0]) + '</button><button type="button" class="patient-panel-button warning" data-status="yellow">' + escapeText(t.checkButtons[1]) + '</button><button type="button" class="patient-panel-button secondary" data-status="green">' + escapeText(t.checkButtons[2]) + '</button><button type="button" class="patient-panel-button secondary" data-close>' + escapeText(t.close) + '</button></div><div class="patient-action-result" role="status" hidden></div>';
            taskPanel.querySelectorAll('[data-status]').forEach(function (button) {
                button.addEventListener('click', function () {
                    const statuses = ['red','yellow','green'];
                    const index = statuses.indexOf(button.dataset.status);
                    const result = taskPanel.querySelector('.patient-action-result');
                    result.className = 'patient-action-result ' + button.dataset.status;
                    result.textContent = t.checkResults[index];
                    result.hidden = false;
                    result.scrollIntoView({block:'nearest'});
                });
            });
        }
        taskPanel.querySelector('[data-close]').addEventListener('click', closeTaskPanel);
        taskPanel.scrollIntoView({block:'start'});
    }

    function init() {
        const home = document.getElementById('tab-home');
        const profileCard = home?.querySelector('.card');
        if (!home || !profileCard || document.querySelector('.patient-home-intro')) return;
        buildTaskHub(home, profileCard);
        buildProfile(profileCard);
        home.addEventListener('change', function (event) {
            if (!event.target.closest('.profile-fields')) return;
            localStorage.setItem(PROFILE_DATE_KEY, new Date().toISOString());
            setTimeout(refreshProfileSummary, 0);
        });
        home.addEventListener('click', function (event) {
            if (!event.target.closest('.profile-fields .option-btn')) return;
            localStorage.setItem(PROFILE_DATE_KEY, new Date().toISOString());
            setTimeout(refreshProfileSummary, 0);
        });
    }

    window.addEventListener('load', init);
})();

