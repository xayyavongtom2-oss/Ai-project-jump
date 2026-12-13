/* Lao / Vietnamese UI language switcher. Stores the original Lao text so switching back is lossless. */
(() => {
  const translations = [
    ['ອອກຈາກລະບົບ','Đăng xuất'],['ໜ້າຫຼັກ','Trang chủ'],['ປະຫວັດການຝຶກ','Lịch sử tập luyện'],['ປະຫວັດ','Lịch sử'],['ຈັດອັນດັບ','Bảng xếp hạng'],['ລາງວັນ','Thành tích'],
    ['ລໍຖ້າເຊື່ອມກ້ອງມືຖື','Đang chờ kết nối camera điện thoại'],['ເຊື່ອມກ້ອງມືຖືກັບ PC','Kết nối camera điện thoại với PC'],['ກົດສ້າງ QR Code ແລ້ວໃຊ້ມືຖືສະແກນ. ເປີດໜ້ານີ້ຄ້າງໄວ້.','Nhấn tạo mã QR rồi dùng điện thoại quét. Giữ trang này luôn mở.'],['ສ້າງ QR Code ເພື່ອເຊື່ອມຕໍ່','Tạo mã QR để kết nối'],['ສ້າງ QR Code ໃໝ່','Tạo mã QR mới'],['ກຳລັງສ້າງ...','Đang tạo...'],['ຍັງບໍ່ມີລະຫັດ','Chưa có mã'],['QR Code ຈະສະແດງຢູ່ບ່ອນນີ້','Mã QR sẽ hiển thị tại đây'],['ເປີດລິ້ງໃນມືຖື','Mở liên kết trên điện thoại'],['ລະຫັດ:','Mã:'],['ສະແກນ QR ຫຼື ເປີດລິ້ງດ້ານລຸ່ມໃນມືຖື','Quét mã QR hoặc mở liên kết bên dưới trên điện thoại'],
    ['ຂະຫຍາຍເຕັມຈໍ','Phóng to toàn màn hình'],['ອອກຈາກເຕັມຈໍ','Thoát toàn màn hình'],['ເຕັມຈໍ','Toàn màn hình'],['ຄັ້ງທີ່ກະໂດດ','Số lần nhảy'],['ລໍຖ້າກ້ອງມືຖື','Đang chờ camera điện thoại'],['ເສັ້ນສີເຫຼືອງ = ເສັ້ນພື້ນ • ຕີນສອງຂ້າງຕ້ອງລອຍພົ້ນເສັ້ນ','Vạch vàng = vạch mặt đất • Cả hai chân phải nhấc khỏi vạch'],['ເສັ້ນພື້ນ','Vạch mặt đất'],['ເວລາ','Thời gian'],['ຄວາມໄວສະເລ່ຍ','Tốc độ trung bình'],['ນາທີ','phút'],['ເລີ່ມນັບ','Bắt đầu đếm'],['ພັກ','Tạm dừng'],['ສືບຕໍ່','Tiếp tục'],['ຢຸດ ແລະ ບັນທຶກ','Dừng và lưu'],['ໝາຍເຫດ: ກ້ອງມືຖືຈະສົ່ງພາບສົດມາທີ່ PC ຜ່ານ WebRTC. ຕ້ອງເປີດ HTTPS ເພື່ອໃຊ້ກ້ອງມືຖື. Calories ເປັນຄ່າປະເມີນ.','Lưu ý: Camera điện thoại truyền hình ảnh trực tiếp đến PC qua WebRTC. Cần HTTPS để sử dụng camera. Calories là giá trị ước tính.'],
    ['ສະບາຍດີ,','Xin chào,'],['ພ້ອມກະໂດດເພື່ອສຸຂະພາບແລ້ວບໍ?','Bạn đã sẵn sàng nhảy dây vì sức khỏe chưa?'],['ທຸກການກະໂດດ ຄືອີກກ້າວຂອງເຈົ້າ','Mỗi cú nhảy là một bước tiến của bạn'],['ເລີ່ມກະໂດດດຽວນີ້','Bắt đầu nhảy ngay'],['ຄັ້ງທັງໝົດ','Tổng số lần'],['ຄັ້ງ','lần'],['ສະຖິຕິຂອງເຈົ້າ','Thống kê của bạn'],['ເບິ່ງປະຫວັດ','Xem lịch sử'],['ຈຳນວນກະໂດດ','Số lần nhảy'],['ເວລາຝຶກທັງໝົດ','Tổng thời gian tập'],['Calories ໂດຍປະມານ','Calories ước tính'],['ການຝຶກລ່າສຸດ','Buổi tập gần đây'],['ຍັງບໍ່ມີປະຫວັດ. ກົດ “ເລີ່ມກະໂດດ” ເພື່ອເລີ່ມຝຶກຄັ້ງທຳອິດ.','Chưa có lịch sử. Nhấn “Bắt đầu nhảy” để bắt đầu buổi tập đầu tiên.'],['ຍັງບໍ່ມີປະຫວັດການຝຶກ','Chưa có lịch sử tập luyện'],['ຄະແນນຈາກຈຳນວນການກະໂດດທີ່ບັນທຶກໄວ້ທັງໝົດ','Điểm được tính từ tổng số lần nhảy đã lưu'],['ນີ້ແມ່ນທ່ານ','Bạn'],['ຍັງບໍ່ມີຄະແນນ. ເປັນຄົນທຳອິດທີ່ເລີ່ມກະໂດດ!','Chưa có điểm. Hãy là người đầu tiên bắt đầu nhảy!'],['ອັນດັບຂອງເຈົ້າ:','Thứ hạng của bạn:'],['ຄວາມສຳເລັດຂອງເຈົ້າ','Thành tích của bạn'],['ສະສົມການກະໂດດ ແລະປົດລັອກລາງວັນ','Tích lũy số lần nhảy và mở khóa phần thưởng'],['ເລີ່ມຕົ້ນ','Người mới bắt đầu'],['ກະໂດດຄົບ','Hoàn thành'],['ກຳລັງໄປໄດ້ດີ','Đang tiến bộ'],['ນັກກະໂດດ','Vận động viên nhảy dây'],['ສຸດຍອດ','Xuất sắc'],
    ['ນັບທຸກການກະໂດດ ພັດທະນາທຸກມື້','Đếm từng cú nhảy, tiến bộ mỗi ngày'],['ສ້າງບັນຊີ','Tạo tài khoản'],['ຍິນດີຕ້ອນຮັບກັບຄືນ','Chào mừng bạn quay lại'],['ຊື່ຜູ້ໃຊ້','Tên người dùng'],['ຕັ້ງຊື່ຜູ້ໃຊ້','Đặt tên người dùng'],['ອີເມວ','Email'],['ລະຫັດຜ່ານ','Mật khẩu'],['ຢ່າງໜ້ອຍ 6 ຕົວ','Ít nhất 6 ký tự'],['ລົງທະບຽນ','Đăng ký'],['ເຂົ້າລະບົບ','Đăng nhập'],['ມີບັນຊີແລ້ວ?','Đã có tài khoản?'],['ຍັງບໍ່ມີບັນຊີ?','Chưa có tài khoản?'],['ສ້າງບັນຊີໃໝ່','Tạo tài khoản mới'],['ຊື່ຜູ້ໃຊ້ ຫຼື ອີເມວ','Tên người dùng hoặc email'],['ກັບໜ້າຫຼັກ','Về trang chủ'],
    ['ກ້ອງມືຖື','Camera điện thoại'],['ເປີດກ້ອງ ແລະ ເຊື່ອມຕໍ່ PC','Bật camera và kết nối với PC'],['ເປີດກ້ອງເພື່ອເລີ່ມ','Nhấn bật camera để bắt đầu'],['ສົ່ງພາບສົດໄປ PC ແລ້ວ ✓','Đã truyền hình ảnh trực tiếp đến PC ✓'],['ວາງມືຖືໃຫ້ໝັ້ນຄົງ ແລະໃຫ້ເຫັນຮ່າງກາຍເຕັມຕົວ. ຢ່າປິດໜ້ານີ້ຂະນະຝຶກ.','Đặt điện thoại chắc chắn và đảm bảo thấy toàn bộ cơ thể. Không đóng trang này khi đang tập.'],['ປ່ຽນກ້ອງ','Đổi camera'],['QR Code ນີ້ໝົດອາຍຸ ຫຼື ບໍ່ຖືກຕ້ອງ. ກະລຸນາສ້າງ QR Code ໃໝ່ຈາກ PC.','Mã QR đã hết hạn hoặc không hợp lệ. Vui lòng tạo mã QR mới từ PC.'],
    ['ລໍຖ້າມືຖືສະແກນ QR Code','Đang chờ điện thoại quét mã QR'],['ໄດ້ຮັບ Answer • ກຳລັງຈັບຄູ່ສັນຍານ','Đã nhận Answer • Đang thiết lập kết nối'],['ຮັບພາບສົດຈາກມືຖື • AI ພ້ອມ','Đã nhận hình ảnh trực tiếp từ điện thoại • AI sẵn sàng'],['ກຳລັງສະແດງພາບສົດ','Đang hiển thị hình ảnh trực tiếp'],['ກວດພົບຄົນ • AI ພ້ອມນັບ','Đã phát hiện người • AI sẵn sàng đếm'],['ກວດພົບຮ່າງກາຍແລ້ວ','Đã phát hiện cơ thể'],['ຍັງບໍ່ພົບຄົນ • ຈັດມຸມກ້ອງໃໝ່','Chưa phát hiện người • Điều chỉnh góc camera'],['ບໍ່ພົບຕົວຄົນ','Không tìm thấy người'],['ກ້ອງມືຖືຕັດການເຊື່ອມຕໍ່','Camera điện thoại đã ngắt kết nối'],['ສັນຍານຂາດ • ກຳລັງລອງໃໝ່','Mất tín hiệu • Đang thử kết nối lại'],['ພັກການນັບ','Tạm dừng đếm'],['AI ພ້ອມນັບ','AI sẵn sàng đếm'],['ບັນທຶກສຳເລັດ!','Lưu thành công!'],['ບັນທຶກບໍ່ສຳເລັດ','Lưu không thành công'],['ເປີດກ້ອງບໍ່ໄດ້. ກວດ HTTPS ແລະອະນຸຍາດ Camera.','Không thể mở camera. Kiểm tra HTTPS và cấp quyền camera.'],['ສົ່ງ Answer ແລ້ວ • ກຳລັງເຊື່ອມ WebRTC','Đã gửi Answer • Đang kết nối WebRTC'],['ປ່ຽນກ້ອງແລ້ວ','Đã đổi camera'],['ປ່ຽນກ້ອງບໍ່ສຳເລັດ','Không thể đổi camera']
  ];
  const dict = new Map(translations);
  const ordered = [...translations].sort((a,b)=>b[0].length-a[0].length);
  const originals = new WeakMap(), rendered = new WeakMap();
  let current = 'lo', observer;
  function translateText(value) {
    let out = value;
    for (const [lo,vi] of ordered) out = out.split(lo).join(vi);
    return out;
  }
  function translateNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const now = node.nodeValue;
    if (rendered.has(node) && rendered.get(node) === now) return;
    originals.set(node, now);
    if (current === 'vi') {
      const next = translateText(now);
      if (next !== now) { node.nodeValue = next; rendered.set(node,next); }
      else rendered.set(node,now);
    } else { rendered.set(node,now); }
  }
  function translateAttributes(root) {
    const els = [root, ...(root.querySelectorAll ? root.querySelectorAll('*') : [])].filter(Boolean);
    els.forEach(el => ['placeholder','title','aria-label'].forEach(attr => {
      if (!el.hasAttribute || !el.hasAttribute(attr)) return;
      const key = 'i18nOriginal' + attr;
      if (!el.dataset[key]) el.dataset[key] = el.getAttribute(attr);
      const source = el.dataset[key];
      el.setAttribute(attr, current === 'vi' ? translateText(source) : source);
    }));
  }
  function applyLanguage(lang) {
    current = lang === 'vi' ? 'vi' : 'lo';
    document.documentElement.lang = current;
    if (observer) observer.disconnect();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originals.has(node)) originals.set(node,node.nodeValue);
      const source = originals.get(node);
      const next = current === 'vi' ? translateText(source) : source;
      node.nodeValue = next; rendered.set(node,next);
    }
    translateAttributes(document.body);
    document.querySelectorAll('[data-language-select]').forEach(s => s.value = current);
    localStorage.setItem('ropeCounterLanguage', current);
    if (observer) observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  function init() {
    const saved = localStorage.getItem('ropeCounterLanguage') || 'lo';
    document.querySelectorAll('[data-language-select]').forEach(s => s.addEventListener('change',()=>applyLanguage(s.value)));
    observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'characterData') translateNode(record.target);
        record.addedNodes && record.addedNodes.forEach(added => {
          if (added.nodeType === Node.TEXT_NODE) translateNode(added);
          else if (added.nodeType === Node.ELEMENT_NODE) {
            const walker = document.createTreeWalker(added,NodeFilter.SHOW_TEXT); let t;
            while ((t=walker.nextNode())) translateNode(t);
            translateAttributes(added);
          }
        });
      });
    });
    applyLanguage(saved);
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
    window.ropeT = key => current === 'vi' ? (dict.get(key) || key) : key;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
