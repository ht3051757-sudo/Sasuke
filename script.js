function playSkill(character) {
    const status = document.getElementById('status');
    let audio;

    if (character === 'naruto') {
        status.innerText = "Naruto sử dụng RASENGAN!";
        audio = document.getElementById('voice-naruto');
    } else if (character === 'sasuke') {
        status.innerText = "Sasuke sử dụng CHIDORI!";
        audio = document.getElementById('voice-sasuke');
    }

    // Phát âm thanh
    if (audio) {
        audio.currentTime = 0; // Chơi lại từ đầu nếu đang phát dở
        audio.play();
    }

    // Hiệu ứng rung màn hình nhẹ
    document.body.style.animation = "shake 0.5s";
    setTimeout(() => { document.body.style.animation = ""; }, 500);
}
