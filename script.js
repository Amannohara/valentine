// Create floating hearts
function createHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Generate hearts continuously
setInterval(createHeart, 300);

// Initialize with some hearts
for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 200);
}

// Navigate between steps
function nextStep(stepNumber) {
    const currentStep = document.querySelector('.step.active');
    const nextStep = document.getElementById('step' + stepNumber);
    
    currentStep.classList.remove('active');
    nextStep.classList.add('active');
}

// YES button functionality - moves away instantly on hover/click
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
let noBtnScale = 1;

function moveYesButton() {
    const maxX = window.innerWidth - yesBtn.offsetWidth - 50;
    const maxY = window.innerHeight - yesBtn.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Move instantly with no transition
    yesBtn.style.transition = 'none';
    yesBtn.style.position = 'fixed';
    yesBtn.style.left = randomX + 'px';
    yesBtn.style.top = randomY + 'px';
    yesBtn.style.transform = 'none';
    
    // Make NO button bigger each time YES is hovered/clicked
    noBtnScale += 0.2;
    noBtn.style.transform = `translateX(-150%) scale(${noBtnScale})`;
}

// Move on hover
yesBtn.addEventListener('mouseenter', moveYesButton);

// Move on click attempt
yesBtn.addEventListener('click', function(e) {
    e.preventDefault();
    moveYesButton();
});

// NO button functionality - show success page after clicking
noBtn.addEventListener('click', function() {
    document.getElementById('step4').classList.remove('active');
    document.getElementById('successPage').classList.add('active');
});
