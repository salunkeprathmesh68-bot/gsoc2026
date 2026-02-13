function handleYes() {
    document.getElementById('successMsg').style.display = 'block';
    document.querySelector('.button-group').style.display = 'none';
    confetti();
}

function handleNo() {
    // kept for compatibility but intentionally does nothing
}

// Make the No button evasive and unclickable
document.addEventListener('DOMContentLoaded', function () {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.container');

    // Attach listeners to dodge on hover and prevent clicks
    function moveNo() {
        const contRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        const padding = 12;
        const maxLeft = Math.max(0, contRect.width - btnRect.width - padding);
        const maxTop = Math.max(0, contRect.height - btnRect.height - padding - 60); // keep above message area
        const left = Math.random() * maxLeft;
        const top = Math.random() * maxTop;
        noBtn.style.left = left + 'px';
        noBtn.style.top = top + 'px';
    }

    noBtn.addEventListener('mouseenter', moveNo);
    noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        moveNo();
    });

    // initial placement
    moveNo();
});

function confetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.fontSize = '24px';
        confetti.textContent = ['🎉', '💝', '⭐', '🌟'][Math.floor(Math.random() * 4)];
        confetti.style.animation = 'fall 3s linear forwards';
        document.body.appendChild(confetti);
    }
}
