function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Variety of heart emojis
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Randomize position, size, and animation duration
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s
    heart.style.opacity = Math.random() * 0.5 + 0.3; // 0.3-0.8
    heart.style.fontSize = Math.random() * 20 + 10 + 'px'; // 10-30px
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 300);

// Rose petal particles
function createRosePetal() {
    const petal = document.createElement('div');
    petal.classList.add('rose-petal');
    petal.innerHTML = '🌹';
    
    // Randomize position, size, and animation
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5-10s
    petal.style.opacity = Math.random() * 0.4 + 0.3; // 0.3-0.7
    petal.style.fontSize = Math.random() * 15 + 10 + 'px'; // 10-25px
    
    document.body.appendChild(petal);
    
    // Remove after animation
    setTimeout(() => {
        petal.remove();
    }, 10000);
}

// Create rose petals occasionally
setInterval(createRosePetal, 800);

// 3D Card tilt effect
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});

// Sparkle particles on mouse movement
let lastSparkleTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    // Throttle sparkle creation to every 100ms
    if (now - lastSparkleTime < 100) return;
    lastSparkleTime = now;
    
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.innerHTML = '✨';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.fontSize = (Math.random() * 10 + 10) + 'px';
    
    document.body.appendChild(sparkle);
    
    // Remove after animation
    setTimeout(() => {
        sparkle.remove();
    }, 3000);
});

// Sound Effects using HTML5 Audio
let yesAudio = null;
let noAudio = null;

// Initialize audio on first user interaction
function initAudio() {
    if (!yesAudio) {
        // Using local sound files
        yesAudio = new Audio('sounds/success.mp3'); // Success/Win sound
        noAudio = new Audio('sounds/sad-trombone.mp4'); // Sad trombone "womp womp"
        
        yesAudio.volume = 0.6;
        noAudio.volume = 0.6;
        
        console.log('✅ Audio files initialized');
    }
}

function playYesSound() {
    console.log('🔊 playYesSound called');
    if (!yesAudio) {
        initAudio();
    }
    
    try {
        yesAudio.currentTime = 0; // Reset to start
        yesAudio.play().then(() => {
            console.log('✅ Yes sound played successfully');
        }).catch(e => {
            console.error('❌ Error playing yes sound:', e);
        });
    } catch (e) {
        console.error('❌ Error playing yes sound:', e);
    }
}

function playNoSound() {
    console.log('🔊 playNoSound called');
    if (!noAudio) {
        initAudio();
    }
    
    try {
        noAudio.currentTime = 0; // Reset to start
        noAudio.play().then(() => {
            console.log('✅ No sound played successfully');
        }).catch(e => {
            console.error('❌ Error playing no sound:', e);
        });
    } catch (e) {
        console.error('❌ Error playing no sound:', e);
    }
}

// Add click event listeners to buttons
document.addEventListener('DOMContentLoaded', () => {
    console.log('📋 DOM loaded, attaching sound listeners...');
    
    // Initialize audio on first click anywhere
    document.body.addEventListener('click', () => {
        console.log('👆 First click detected, initializing audio...');
        initAudio();
    }, { once: true });
    
    // Yes button sound
    const yesButtons = document.querySelectorAll('.yes-btn');
    console.log('Found', yesButtons.length, 'Yes buttons');
    yesButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent immediate navigation
            console.log('✅ Yes button clicked!');
            initAudio();
            playYesSound();
            
            // Navigate after sound plays (2 second delay)
            const targetUrl = btn.getAttribute('href');
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 2000);
        });
    });
    
    // No button sound
    const noButtons = document.querySelectorAll('.no-btn');
    console.log('Found', noButtons.length, 'No buttons');
    noButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent immediate navigation
            console.log('❌ No button clicked!');
            initAudio();
            playNoSound();
            
            // Navigate after sound plays (2 second delay)
            const targetUrl = btn.getAttribute('href');
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 2000);
        });
    });
    
    console.log('✅ Sound event listeners attached');
});
