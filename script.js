const CORRECT_KEY = "index.html"; 
const CORRECT_CIPHER = "PS1QU1dSRC09"; 
let glitchTimeout;

function applyTypingGlitch(inputElement) {
    const winElement = document.getElementById('mainWindow');
    inputElement.classList.add('chromatic-aberration');
    winElement.classList.add('window-glitch');
    
    clearTimeout(glitchTimeout);
    glitchTimeout = setTimeout(() => {
        inputElement.classList.remove('chromatic-aberration');
        winElement.classList.remove('window-glitch');
    }, 300);
}

function initSession() {
    document.getElementById('step0').style.display = "none";
    document.getElementById('step1').style.display = "block";
    
    const music = document.getElementById('bgMusic');
    const glitch = document.getElementById('glitchSound');
    
    music.load();
    glitch.load();
    music.volume = 0;
    
    let playPromise = music.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            let fadeInterval = setInterval(() => {
                if (music.volume < 0.5) {
                    music.volume = Math.min(music.volume + 0.05, 0.5);
                } else {
                    clearInterval(fadeInterval);
                }
            }, 200);
        }).catch(error => console.log(error));
    }
    triggerGlitchSystem();
}

function clearVisualEffects() {
    document.body.style.background = "";
    document.body.style.filter = "none";
    const winElement = document.getElementById('mainWindow');
    if (winElement) {
        winElement.style.transform = "none";
        winElement.style.filter = "none";
    }
}

function executeVisualGlitch(type) {
    const winElement = document.getElementById('mainWindow');
    if (type === 1) {
        document.body.style.background = "#555555";
        document.body.style.filter = "contrast(3) brightness(1.2) blur(0.5px)";
        winElement.style.transform = "translate(4px, -2px) skewX(3deg)";
    } else if (type === 2) {
        document.body.style.background = "#051f38";
        document.body.style.filter = "invert(0.8) blur(3px)";
        winElement.style.transform = "translate(-5px, 3px) scale(0.98)";
        winElement.style.filter = "hue-rotate(90deg)";
    } else {
        document.body.style.background = "#1e88e5";
        document.body.style.filter = "hue-rotate(120deg) saturate(2.5)";
        winElement.style.transform = "translate(2px, 4px) skewY(-1deg)";
    }
    setTimeout(clearVisualEffects, 250);
}

function triggerGlitchSystem() {
    const nextGlitch = Math.floor(Math.random() * 4000) + 5000;
    setTimeout(() => {
        const glitchAudio = document.getElementById('glitchSound');
        glitchAudio.pause();
        glitchAudio.currentTime = 0;
        glitchAudio.volume = 0.4;
        glitchAudio.play().catch(e => {});

        const glitchType = Math.floor(Math.random() * 3) + 1;
        executeVisualGlitch(glitchType);

        triggerGlitchSystem();
    }, nextGlitch);
}

function checkKey() {
    const input = document.getElementById('keyInput').value;
    if (input === CORRECT_KEY) {
        document.getElementById('step1').style.display = "none";
        document.getElementById('step2').style.display = "block";
    } else {
        document.getElementById('error1').innerText = "☒ Отказ в доступе: Неверный дескриптор файла.";
    }
}

function checkCipher() {
    const input = document.getElementById('cipherInput').value;
    if (input === CORRECT_CIPHER) {
        document.getElementById('wTitle').style.display = "none";
        const win = document.getElementById('mainWindow');
        win.style.background = "transparent";
        win.style.border = "none";
        win.style.boxShadow = "none";
        document.getElementById('step2').style.display = "none";
        document.getElementById('step3').style.display = "block";
    } else {
        document.getElementById('error2').innerText = "☒ Ошибка контрольной суммы CRC32. Код неверен.";
    }
}
