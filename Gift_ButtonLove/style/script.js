const sound = document.getElementById('popsound');
const nyanCat = document.getElementById('nyan-cat');
const meow = document.getElementById('meosound');

nyanCat.addEventListener('click', () => {
  meow.play();
});

nyanCat.addEventListener('touchstart', () => {
  meow.play();
});

const messages = [
  "Anh yêu qchi 💕", "Anh thương qchi 🤗", "I love you qchi 🥰",
  "qchi thật xinh đẹp 🌸", "Hạnh phúc nhé qchi 💫", "❤️ Gửi yêu thương đến qchi ❤️",
  "Luôn mỉm cười nha qchi 😊", "Love you 3000, qchi 💖", "Cảm ơn vì tất cả, qchi 🌷",
  "qchi là món quà tuyệt vời 🎁", "Trái tim này là của qchi 💘", "qchi làm thế giới này đẹp hơn 💐",
  "Love you in every universe, qchi 🌍", "qchi là duy nhất 💞", "Saranghaeyo, qchi ❤️",
  "Anh nhớ qchi nhiều 🌈", "You are my everything, qchi 🫶", "Yêu qchi không cần lý do ✨",
  "qchi là lý do anh luôn mỉm cười 😘", "Anh yêu qchi vì qchi là chính qchi 💫",

  // trend mở rộng
  "Tim anh bật đèn xanh, yêu qchi thì nói nhanh nhanh 💖",
  "qchi có mỏi chân không, sao cứ chạy mãi trong tim anh vậy 😳",
  "Nắng có thể tắt, nhưng tình anh dành cho qchi thì không ☀️",
  "qchi ơi, có mệt không? Gánh cả thế giới đáng yêu như vậy mà 💕",
  "qchi như Google ấy, vì anh tìm gì cũng thấy qchi 🔍",
  "Trái tim anh bị lỗi, vì thiếu update từ qchi 🧡",
  "qchi có biết cài Win không? Cài hộ anh cái hệ điều hành có qchi 🖥️",
  "Anh không cần cà phê, chỉ cần qchi là tỉnh 💗",
  "qchi ơi, trời đổ mưa rồi — mình đổ nhau luôn nha ☔",
  "Tim anh như drive trống, chỉ muốn chứa hình qchi 📸",
  "qchi không phải nắng, nhưng qchi làm tim anh chói chang 🌤️",
  "qchi cười một cái, anh quên luôn mật khẩu tim mình 🔑",
  "qchi là wifi à? Cứ gần qchi là anh thấy mạnh 🛜",
  "Anh không thích ăn ngọt, nhưng nghiện nụ cười của qchi 🍬",
  "qchi có phép thuật không? Cứ nhìn qchi là mọi thứ xung quanh mờ dần ✨",
  "Anh muốn làm Google Maps, để tìm đường đến tim qchi 🗺️",
  "qchi là lý do anh mở điện thoại cả ngày 📱",
  "Nghe nói qchi thích người tâm lý — anh đang học chuyên ngành đó 🧠",
  "Nếu được chọn giữa cả thế giới và qchi, anh chọn qchi vì qchi là thế giới 🌎",
  "Trời sinh ra qchi là để anh có lý do mỉm cười mỗi sáng 🌞",
  "Anh không biết yêu đúng cách, chỉ biết yêu đúng người — là qchi 💌",
  "qchi là bản nhạc, còn anh là người lỡ nghe và chẳng muốn dừng 🎵",
  "Anh chẳng cần đèn ngủ, vì qchi là ánh sáng trong tim 💡",
  "Gọi qchi là đồng hồ, vì mỗi giây anh đều nhớ đến qchi ⏰",
  "qchi như câu hỏi khó, mà anh lại thích giải hoài không xong 💭",
  "Anh chẳng biết thả thính, chỉ biết thả tim cho qchi thôi 💓",
  "Nếu mỗi lần nghĩ đến qchi là một giọt nước, chắc anh đã có cả đại dương 🌊",
  "qchi là viên kẹo ngọt, lỡ ăn rồi là nghiện 🍭",
  "qchi có phải là mùa thu không, sao anh cứ muốn chìm trong qchi 🍂",
  "qchi là lý do khiến anh không cần ngủ — vì mơ cũng là qchi 🌙",
  "Nếu anh là thơ, thì qchi là vần — thiếu qchi là chẳng thành câu 💞",
  "Gặp qchi rồi, ai cũng thành người lạc quan ☀️",
  "qchi online là anh thấy ngày đẹp hơn liền 😆",
  "Chẳng cần Valentine, chỉ cần ngày nào cũng có qchi 💝",
  "Anh không biết vì sao, càng nói chuyện với qchi càng thấy nhớ 😳",
  "Nếu hạnh phúc là có qchi, thì anh đang rất giàu 💰❤️",

  // tiếp thêm
  "Say rượu thì đau đầu, say qchi thì ngọt ngào rất lâu 🍷",
  "qchi ơi, cho anh mượn một nụ cười nhé? Bảo tồn toàn bộ ngày hôm nay 😊",
  "Người ta nói: ‘Ế’ là do chưa gặp đúng người. May là anh đã gặp qchi 🙏",
  "Anh muốn trở thành home của qchi — nơi qchi luôn thấy yên bình 🏡",
  "qchi là đoạn text mà anh muốn ghi nhớ mãi 📝",
  "Anh không thích toàn bộ em, chỉ cần một phần nhỏ là trái tim qchi thôi ❤️",
  "qchi như bản update mới nhất — anh luôn muốn tải và giữ lại 💾",
  "Nếu yêu qchi là một trò chơi, anh nguyện chơi không pause 🎮",
  "qchi là giai điệu chill nhất trong playlist trái tim anh 🎧",
  "Mọi con đường dẫn anh tới qchi, đường tắt hay đường dài đều ok 🚗",
  "Anh không cần hero, chỉ cần được là người bên qchi lúc em cần 💪",
  "qchi là chill đầu ngày anh nhâm nhi mãi ☕",
  "Mỗi khi nghĩ tới qchi, anh thấy cả thế giới tạm ngưng để nghe tim mình ❤️",
  "qchi không phải cookies, nhưng anh vẫn muốn lưu luôn mãi 🍪",
  "Anh xin lỗi vì… đã lỡ thích qchi nhiều hơn một lần 😅",
  "qchi là file không thể xoá khỏi ổ cứng trái tim anh 🖥️",
  "Anh không nói nhiều, nhưng mỗi khi im lặng là nghĩ về qchi 🧘",
  "Nếu có 1 vé đi tới trái tim qchi, anh mua luôn VIP 🎫",
  "qchi là phiên bản giới hạn mà anh mãi mong có 💎",
  "Anh chẳng cần filter, vì qchi đã làm bức ảnh đời anh đẹp hơn 📷",
  "qchi là lý do anh biết thế nào là thật lòng 🔐",
  "Anh không cần feedback, vì mỗi lần thấy qchi là anh đã được validate ✅",
  "qchi là hơi thở đầu tiên mỗi khi mở mắt ☀️",
  "Anh không muốn làm tia chớp, vì qchi cần người ổn định ⚡",
  "qchi như pixel mềm nhất trong màn hình anh 💻",
  "Anh muốn làm bookmark trái tim qchi — để mở lại mỗi ngày 📖",
  "qchi là nội dung trending mà anh muốn chú ý mỗi giờ 🔔",
  "Anh không phải influencer, nhưng nhìn qchi là anh trending mãi trong tim 💬",
  "qchi là ổ bánh mì ấm mà anh muốn mỗi sáng 🍞",
  "Anh không cần wifi, vì gần qchi là kết nối mạnh nhất 🌐",
  "qchi là push-notification ngọt ngào mỗi khi anh nghĩ tới em 🔔",
  "Anh muốn ghost-mode hết với mọi thứ, chỉ muốn focus vào qchi 🎯",
  "qchi là sandbox của trái tim anh — đang test và sẽ không debug 🚧",
  "Anh nguyện là “download” mãi hình ảnh qchi trong tâm trí 🎞️",
  "qchi là backup cuối cùng mà anh luôn giữ 💾",
  "Anh không dùng cheat, vì yêu qchi là bản real nhất 🏆",
  "qchi là thành phố an toàn mà anh có thể call home 🏙️",
  "Anh không cần highlight, vì qchi đã làm ngày anh nổi bật ✨"
];



function showRandomMessage(event) {
  sound.play();
  const msg = document.createElement("div");
  msg.className = "message";
  msg.textContent = messages[Math.floor(Math.random() * messages.length)];

  const directions = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4];
  const angle = directions[Math.floor(Math.random() * directions.length)];
  const distance = 200;
  const dx = Math.cos(angle) * distance + "px";
  const dy = Math.sin(angle) * distance + "px";
  msg.style.setProperty('--dx', dx);
  msg.style.setProperty('--dy', dy);

  const rect = event.currentTarget.getBoundingClientRect();
  msg.style.left = rect.left + rect.width / 2 + "px";
  msg.style.top = rect.top + rect.height / 2 + "px";
  msg.style.transform = "translate(-50%, -50%)";
  msg.style.position = "fixed";

  document.body.appendChild(msg);

  setTimeout(() => msg.remove(), 3000);
}
