const snow = document.querySelector('.snow');

// ❄️ tăng số lượng tuyết
for (let i = 0; i < 120; i++) {
    const flake = document.createElement('div');
    flake.className = 'flake';

    flake.style.left = Math.random() * 100 + 'vw';

    // kích thước ngẫu nhiên
    const size = Math.random() * 3 + 2;
    flake.style.width = size + 'px';
    flake.style.height = size + 'px';

    // tốc độ rơi
    flake.style.animationDuration = 4 + Math.random() * 6 + 's';

    // độ trong
    flake.style.opacity = Math.random() * 0.6 + 0.2;

    snow.appendChild(flake);
}
function openPopup() {
    document.getElementById("overlay").style.display = "block";
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("popup").style.display = "none";
}
for (let i = 0; i < 40; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.top = Math.random() * 100 + 'vh';
    s.style.animationDelay = Math.random() * 4 + 's';
    document.body.appendChild(s);
}
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

let isPlaying = true;

// cố gắng phát ngay khi load
window.addEventListener('load', () => {
    music.volume = 0.5;

    const playAttempt = music.play();

    if (playAttempt !== undefined) {
        playAttempt.catch(() => {
            // nếu bị chặn → click bất kỳ đâu là phát
            document.body.addEventListener('click', () => {
                music.play();
            }, { once: true });
        });
    }
});

// nút chỉ để TẮT / BẬT
musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicBtn.textContent = '🔇';
    } else {
        music.play();
        musicBtn.textContent = '🔊';
    }
    isPlaying = !isPlaying;
});
