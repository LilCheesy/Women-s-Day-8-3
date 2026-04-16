document.addEventListener("DOMContentLoaded", () => {
     const envelope = document.getElementById("envelope");
     const typewriterText = document.getElementById("typewriter-text");
     const bgMusic = document.getElementById("bgMusic");
     const letterOverlay = document.getElementById("letter-overlay");

     // --- 1. Hiệu Ứng Gõ Chữ (Typewriter) ---
     // // THAY ĐỔI TEXT Ở ĐÂY
     const textToType = "Chào em, cô gái của anh ❤️";
     let index = 0;

     function typeWriter() {
          if (index < textToType.length) {
               typewriterText.innerHTML += textToType.charAt(index);
               index++;
               setTimeout(typeWriter, 50); // Tốc độ gõ phím nhanh hơn
          }
     }

     // Bắt đầu hiệu ứng gõ chữ sau 1 giây
     setTimeout(typeWriter, 1000);

     // --- 2. Xử Lý Tương Tác Click (The Magic Moment) ---
     envelope.addEventListener("click", () => {
          // Nếu đã mở rồi thì không cho click nữa
          if (envelope.classList.contains("open")) return;

          // 2.1 Mở nắp phong bì & rớt bức thư lên
          envelope.classList.add("open");

          // 2.2 Chạy nhạc nền lofi
          // Do có tương tác của người dùng nên music.play() sẽ không bị trình duyệt chặn
          bgMusic.volume = 0.6; // Âm lượng vừa phải
          bgMusic.play().catch(e => console.log("Trình duyệt chặn autoplay audio: ", e));

          // 2.3 Bắn pháo hoa (Confetti tim rớt) sau khi nắp bung lên
          setTimeout(() => {
               triggerConfetti();
          }, 400);

          // 2.4 Quá trình chuyển từ phong bì sang thư đọc toàn màn hình
          setTimeout(() => {
               // Làm mờ toàn bộ cụm phong bì
               envelope.classList.add("fade-out");
               typewriterText.style.opacity = '0';
               typewriterText.style.transition = 'opacity 1s ease';

               // Xoá display:none của overlay
               letterOverlay.classList.remove("hidden");

               // Kích hoạt class visible để kích hoạt toàn bộ CSS transition lật giấy lên và chữ fade-in rải rác
               setTimeout(() => {
                    letterOverlay.classList.add("visible");
               }, 50);

          }, 1800); // Khoảng chờ để người dùng ngắm thư trượt lên từ phong bì (1.8s)
     });

     // --- 3. Hàm tạo mưa tim / hạt lãng mạn (Canvas Confetti) ---
     function triggerConfetti() {
          // Cấu hình thời gian bắn 3 giây
          const duration = 3000;
          const animationEnd = Date.now() + duration;
          const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 0 };

          function randomInRange(min, max) {
               return Math.random() * (max - min) + min;
          }

          const interval = setInterval(function () {
               const timeLeft = animationEnd - Date.now();

               if (timeLeft <= 0) {
                    return clearInterval(interval);
               }

               const particleCount = 40 * (timeLeft / duration);

               // Tạo confetti. Shapes có 'heart' trên phiên bản 1.9.0+
               // // THAY ĐỔI MÀU SẮC PHÁO HOA TẠI ĐÂY (dùng các tone đỏ, hồng)
               confetti(Object.assign({}, defaults, {
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
                    colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffc0cb'],
                    shapes: ['heart', 'circle'],
                    scalar: randomInRange(0.8, 1.4) // Kích thước hạt sinh động
               }));
          }, 300);
     }
});
