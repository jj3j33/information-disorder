// Sound Manager using Web Audio API
const SoundManager = {
    audioCtx: null,

    init() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    playTone(freq, type, duration, volume = 0.1) {
        this.init();
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

        gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
    },

    playCorrect() {
        this.playTone(523.25, 'sine', 0.3); // C5
        setTimeout(() => this.playTone(659.25, 'sine', 0.4), 100); // E5
    },

    playWrong() {
        this.playTone(220, 'sawtooth', 0.3, 0.05); // A3
    },

    playComplete() {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 'sine', 0.6), i * 150);
        });
    }
};

const scenarios = [
    {
        id: 1,
        content: "看到標題寫著『震驚！喝這杯水竟然可以治百病』，我選擇先冷靜，想想這是否符合常理。",
        principle: "unbelief",
        hint: "保持懷疑的態度..."
    },
    {
        id: 2,
        content: "收到朋友轉傳的驚人內幕消息，在還沒確認真實性之前，我忍住不按『分享』鍵。",
        principle: "unspread",
        hint: "截斷傳播鏈..."
    },
    {
        id: 3,
        content: "我絕對不為了好玩，而去合成或編造虛假的對話紀錄或新聞畫面。",
        principle: "unmake",
        hint: "源頭把關，不產生垃圾資訊..."
    },
    {
        id: 4,
        content: "看到一則來源不明的健康資訊，我立刻打開『MyGoPen』或『台灣事實查核中心』進行查核。",
        principle: "verify",
        hint: "善用工具，尋找證據..."
    },
    {
        id: 5,
        content: "發現自己不小心轉傳了錯誤訊息，我主動在朋友圈發文說明並提供正確的資訊。",
        principle: "clarify",
        hint: "即時止損，還原真相..."
    }
];

let currentCardIndex = 0;
let score = 0;

const cardsDeck = document.getElementById('cards-deck');
const zones = document.querySelectorAll('.zone');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const resultOverlay = document.getElementById('result-overlay');

function initGame() {
    renderCard();
    setupDragAndDrop();
}

function renderCard() {
    cardsDeck.innerHTML = '';
    if (currentCardIndex < scenarios.length) {
        const scenario = scenarios[currentCardIndex];
        const card = document.createElement('div');
        card.className = 'action-card';
        card.draggable = true;
        card.dataset.principle = scenario.principle;
        card.innerHTML = `
            <div class="card-content">${scenario.content}</div>
            <div class="card-hint">${scenario.hint}</div>
        `;
        cardsDeck.appendChild(card);

        card.addEventListener('dragstart', (e) => {
            card.classList.add('dragging');
            e.dataTransfer.setData('text/plain', scenario.principle);
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });
    } else {
        showResult();
    }
}

function setupDragAndDrop() {
    zones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');

            const expectedPrinciple = zone.dataset.principle;
            const actualPrinciple = e.dataTransfer.getData('text/plain');

            if (expectedPrinciple === actualPrinciple) {
                handleCorrectDrop(zone, actualPrinciple);
            } else {
                handleWrongDrop(zone);
            }
        });
    });
}

function handleCorrectDrop(zone, principle) {
    SoundManager.playCorrect();
    // Visual feedback on zone
    const scenario = scenarios[currentCardIndex];
    const dropFeedback = document.createElement('div');
    dropFeedback.className = 'dropped-card';
    dropFeedback.innerText = scenario.content.substring(0, 20) + '...';
    zone.appendChild(dropFeedback);

    // Audio/Visual effects (optional)
    createParticles(zone);

    // Update progress
    currentCardIndex++;
    score++;
    updateProgress();

    // Next card
    setTimeout(renderCard, 300);
}

function handleWrongDrop(zone) {
    SoundManager.playWrong();
    zone.style.borderColor = 'var(--error)';
    zone.style.background = 'rgba(239, 68, 68, 0.1)';

    // Shake effect on card
    const card = document.querySelector('.action-card');
    card.style.animation = 'shake 0.5s';

    setTimeout(() => {
        zone.style.borderColor = '';
        zone.style.background = '';
        card.style.animation = '';
    }, 500);
}

function updateProgress() {
    const percent = (currentCardIndex / scenarios.length) * 100;
    progressFill.style.width = `${percent}%`;
    progressText.innerText = `進度：${currentCardIndex} / ${scenarios.length}`;
}

function showResult() {
    SoundManager.playComplete();
    resultOverlay.classList.remove('hidden');
}

function createParticles(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
        const p = document.createElement('div');
        p.style.position = 'fixed';
        p.style.left = rect.left + rect.width / 2 + 'px';
        p.style.top = rect.top + rect.height / 2 + 'px';
        p.style.width = '8px';
        p.style.height = '8px';
        p.style.background = 'var(--accent-primary)';
        p.style.borderRadius = '50%';
        p.style.pointerEvents = 'none';
        p.style.zIndex = '3000';

        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const dist = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;

        p.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => p.remove();
    }
}

// Keyframe for shake
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

initGame();
