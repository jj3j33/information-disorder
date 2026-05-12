/**
 * 資訊失序學習網站 - 核心邏輯
 */

const DEFAULT_POSTS = [
    // 錯誤資訊 (Misinformation)
    {
        id: 1,
        username: "成長小幫手",
        handle: "@grow_tall",
        content: "🥤 每天喝無糖綠茶可以長高 5 公分！我表哥國三喝一年直接暴風抽高！",
        type: "misinformation",
        explanation: "這是錯誤資訊。身高受基因與營養影響，單純喝綠茶並無醫學證明能快速長高，屬於無意散播的誤導訊息。",
        isNormal: false
    },
    {
        id: 2,
        username: "科技 3C 通",
        handle: "@tech_master",
        content: "📢 聽說只要把手機調成飛航模式充電，電池壽命會增加 10 年！",
        type: "misinformation",
        explanation: "這是錯誤資訊。飛航模式只是充電較快，並不會影響電池壽命長短，這類謠言通常源於對科技的誤解。",
        isNormal: false
    },
    {
        id: 3,
        username: "氣象觀察家",
        handle: "@earthquake_warn",
        content: "😱 明天地震機率 99%！！我爸朋友在氣象局工作剛說的！",
        type: "misinformation",
        explanation: "這是錯誤資訊。目前科學技術尚無法精準預測地震發生率，且『朋友在內部工作』是假訊息常見的虛假權威套路。",
        isNormal: false
    },
    {
        id: 4,
        username: "健康加油站",
        handle: "@health_station",
        content: "🍵 每天早上喝一杯熱水加檸檬和一點點鹽巴，可以徹底清除體內的癌症細胞！我的阿姨這樣做了一個月，身體檢查什麼問題沒了。",
        type: "misinformation",
        explanation: "這是錯誤資訊。雖然檸檬水健康，但宣稱能『徹底清除癌症』完全沒有科學依據，這類訊息容易誤導患者延誤就醫。",
        isNormal: false
    },

    // 不實資訊 (Disinformation)
    {
        id: 5,
        username: "點數大亨",
        handle: "@free_points",
        content: "🎁【100%必中】點這個連結登入遊戲帳號，免費領 5000 點數！",
        type: "disinformation",
        explanation: "這是不實資訊。這是典型的網路釣魚詐騙，意圖騙取使用者的帳號密碼，屬於刻意捏造的誤導資訊。",
        isNormal: false
    },
    {
        id: 6,
        username: "遊戲情報站",
        handle: "@game_news_tw",
        content: "🎮官方偷偷公告：今晚登入遊戲送「限定神裝」！快點這連結領取！",
        type: "disinformation",
        explanation: "這是不實資訊。假冒官方消息誘導使用者點擊不明連結，通常包含惡意程式或釣魚頁面。",
        isNormal: false
    },
    {
        id: 7,
        username: "門票快閃商",
        handle: "@concert_ticket",
        content: "🎁【限時 5 分鐘】輸入帳號密碼即可免費領演唱會門票！",
        type: "disinformation",
        explanation: "這是不實資訊。利用『限時』製造焦慮感，誘導使用者在不自覺中交出帳號權限。",
        isNormal: false
    },
    {
        id: 8,
        username: "外掛福利社",
        handle: "@game_hacks",
        content: "🎮免費外掛下載！保證不會被鎖帳號！",
        type: "disinformation",
        explanation: "這是不實資訊。外掛程式通常包含木馬病毒，且宣稱『不被鎖』是為了降低使用者的戒心。",
        isNormal: false
    },

    // 惡意資訊 (Malinformation)
    {
        id: 9,
        username: "校園八卦王",
        handle: "@school_leak",
        content: "📷 這是某同學以前的照片，差超多！！",
        type: "malinformation",
        explanation: "這是惡意資訊。雖然照片可能是真的，但未經同意散播他人隱私照片意圖羞辱，屬於網路霸凌行為。",
        isNormal: false
    },
    {
        id: 10,
        username: "正義使者",
        handle: "@justice_fake",
        content: "📢 這個人的電話、住址都在這裡，大家自己看。",
        type: "malinformation",
        explanation: "這是惡意資訊。公開他人私密聯絡資訊（肉搜），意圖煽動群眾進行騷擾，其動機具有高度惡意。",
        isNormal: false
    },
    {
        id: 11,
        username: "成績揭露站",
        handle: "@grades_reveal",
        content: "😏 大家快看某人這次的段考成績~（附成績單照片）",
        type: "malinformation",
        explanation: "這是惡意資訊。成績屬於個人隱私，公開他人弱點進行嘲諷，是典型的惡意傷害資訊。",
        isNormal: false
    },
    {
        id: 12,
        username: "潮流評論家",
        handle: "@fashion_hater",
        content: "📷 某人的髮型也太醜了吧 😂",
        type: "malinformation",
        explanation: "這是惡意資訊。針對個人外貌進行公開嘲笑與批評，旨在破壞他人的自尊與名譽。",
        isNormal: false
    },

    // 正常貼文 (Normal)
    {
        id: 13,
        username: "小胖美食家",
        handle: "@fatty_foodie",
        content: "今天午餐居然有我最愛的咖哩飯 🍛 超開心～",
        type: "none",
        explanation: "",
        isNormal: true
    },
    {
        id: 14,
        username: "影迷筆記",
        handle: "@movie_nerd",
        content: "剛看完新上映的電影，特效真的超帥！大家有推薦其他好看的嗎？",
        type: "none",
        explanation: "",
        isNormal: true
    },
    {
        id: 15,
        username: "熱血社團人",
        handle: "@club_life",
        content: "今天社團成果發表順利結束！辛苦大家這幾週練習了 🙌",
        type: "none",
        explanation: "",
        isNormal: true
    }
];

class InfoDisorderSimulator {
    constructor() {
        this.posts = JSON.parse(localStorage.getItem('info_disorder_posts')) || DEFAULT_POSTS;
        this.selectedPost = null;
        this.selectedCard = null;

        // Elements
        this.wallContainer = document.getElementById('post-wall');
        this.modal = document.getElementById('modal-overlay');
        this.modalPostPreview = document.getElementById('modal-post-preview');
        this.feedbackArea = document.getElementById('feedback-area');
        this.feedbackStatus = document.getElementById('feedback-status');
        this.feedbackText = document.getElementById('feedback-text');
        this.closeModalBtn = document.getElementById('close-modal');
        
        this.adminBtn = document.getElementById('btn-admin');
        this.adminPanel = document.getElementById('admin-panel');
        this.closeAdminBtn = document.getElementById('close-admin');
        this.jsonEditor = document.getElementById('json-editor');
        this.saveJsonBtn = document.getElementById('save-json');
        this.resetJsonBtn = document.getElementById('reset-json');

        // Learning Mode Elements
        this.btnLearning = document.getElementById('btn-learning');
        this.wallSection = document.getElementById('wall-section');
        this.learningSection = document.getElementById('learning-section');
        this.learningFeedback = document.getElementById('learning-feedback');
        this.learningFeedbackText = document.getElementById('learning-feedback-text');
        this.btnResetLearning = document.getElementById('btn-reset-learning');
        this.draggableZone = document.querySelector('.draggable-zone');
        this.linkPrevention = document.getElementById('link-prevention');

        this.scrollSpeed = 0.8; // Increased speed for more dynamic feel
        this.isPaused = false;
        
        // Tracking correctly identified posts
        this.correctlyIdentified = new Set();
        
        // Sound Effects
        this.sounds = {
            correct: new Audio('https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'),
            wrong: new Audio('https://assets.mixkit.co/active_storage/sfx/2569/2569-preview.mp3')
        };
        this.sounds.correct.volume = 0.6; // Balance volume
        this.sounds.wrong.volume = 1.0;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.jsonEditor.value = JSON.stringify(this.posts, null, 4);
        this.fillWall();
        
        // Check for learning mode deep link
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('mode') === 'learning') {
            this.toggleLearningMode(true);
        }
    }

    shufflePosts() {
        // Fisher-Yates Shuffle
        for (let i = this.posts.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.posts[i], this.posts[j]] = [this.posts[j], this.posts[i]];
        }

        // Secondary pass to avoid consecutive types if possible
        for (let i = 0; i < this.posts.length - 1; i++) {
            if (this.posts[i].type === this.posts[i + 1].type) {
                for (let k = i + 2; k < this.posts.length; k++) {
                    if (this.posts[k].type !== this.posts[i].type) {
                        [this.posts[i + 1], this.posts[k]] = [this.posts[k], this.posts[i + 1]];
                        break;
                    }
                }
            }
        }

        // Assign stable random properties for seamless looping
        this.posts.forEach(post => {
            if (!post.visuals) {
                post.visuals = {
                    rotation: (Math.random() - 0.5) * 8,
                    duration: 3 + Math.random() * 2,
                    delay: -Math.random() * 5
                };
            }
        });
    }

    fillWall() {
        this.wallContainer.innerHTML = '';
        
        // Shuffle posts before rendering
        this.shufflePosts();

        // Render four sets of cards to guarantee full coverage on any screen size
        for (let i = 0; i < 4; i++) {
            this.posts.forEach(post => {
                const card = this.createPostCard(post);
                this.wallContainer.appendChild(card);
            });
        }

        // Precise jump point calculation
        setTimeout(() => {
            const cards = this.wallContainer.querySelectorAll('.post-card');
            if (cards.length > this.posts.length) {
                // We find the exact vertical distance between the same post in set 1 and set 2
                const firstCard = cards[0].getBoundingClientRect();
                const secondSetFirstCard = cards[this.posts.length].getBoundingClientRect();
                
                const limit = secondSetFirstCard.top - firstCard.top;
                this.startAutoScroll(limit);
            }
        }, 100); // Faster check
    }

    startAutoScroll(limit) {
        // Cancel existing animation if any
        if (this.scrollFrame) cancelAnimationFrame(this.scrollFrame);

        const scroll = () => {
            if (!this.isPaused) {
                // Smoothly scroll the container, not the window
                this.wallContainer.scrollBy(0, this.scrollSpeed);
                
                // Pixel-perfect loop reset
                if (this.wallContainer.scrollTop >= limit) {
                    this.wallContainer.scrollTop = 0;
                }
            }
            this.scrollFrame = requestAnimationFrame(scroll);
        };
        this.scrollFrame = requestAnimationFrame(scroll);
    }

    createPostCard(post) {
        const card = document.createElement('div');
        const isAlreadyCorrect = this.correctlyIdentified.has(post.id);
        
        card.className = `post-card ${isAlreadyCorrect ? 'correct' : ''}`;
        card.setAttribute('data-id', post.id);
        
        // Use stable random properties for the 'wall' look
        const { rotation, duration, delay } = post.visuals;
        
        card.style.transform = `rotate(${rotation}deg)`;
        card.style.animationDuration = `0.8s, ${duration}s`;
        card.style.animationDelay = `0s, ${delay}s`;
        
        const tag = this.getDisplayTag(post.type);

        card.innerHTML = `
            <div class="post-tag">#${tag}</div>
            <div class="post-header">
                <div class="avatar"></div>
                <div class="user-info">
                    <span class="username">${post.username}</span>
                    <span class="handle">${post.handle}</span>
                </div>
            </div>
            <div class="post-body">${post.content}</div>
            <div class="post-footer">
                <span>❤️ ${Math.floor(Math.random() * 500)}</span>
                <span>💬 ${Math.floor(Math.random() * 50)}</span>
            </div>
        `;

        card.addEventListener('click', () => {
            // Even if already correct, we allow opening to see explanation
            this.isPaused = true; 
            this.selectedCard = card;
            this.openClassification(post);
        });
        return card;
    }

    getDisplayTag(type) {
        switch(type) {
            case 'misinformation': return '錯誤資訊';
            case 'disinformation': return '不實資訊';
            case 'malinformation': return '惡意資訊';
            default: return '正常貼文';
        }
    }

    replaceCard(card) {
        // Find all instances of this post in the wall and mark them correct
        const postId = card.getAttribute('data-id');
        this.correctlyIdentified.add(parseInt(postId));
        
        document.querySelectorAll(`.post-card[data-id="${postId}"]`).forEach(c => {
            c.classList.add('correct');
        });

        this.isPaused = false; 
    }

    openClassification(post) {
        if (post.isNormal) {
            this.showToast("這是一則正常貼文，不需要特別辨識！✨");
            this.isPaused = false;
            return;
        }

        this.selectedPost = post;
        this.modalPostPreview.innerHTML = `
            <div class="post-header">
                <div class="avatar"></div>
                <div class="user-info">
                    <span class="username">${post.username}</span>
                    <span class="handle">${post.handle}</span>
                </div>
            </div>
            <div class="post-body">${post.content}</div>
        `;
        
        this.feedbackArea.classList.add('hidden');
        this.modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    setupEventListeners() {
        this.closeModalBtn.addEventListener('click', () => {
            this.modal.classList.add('hidden');
            document.body.style.overflow = 'hidden';
            this.isPaused = false; // Resume if user closes without success
        });

        document.querySelectorAll('.opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const choice = btn.dataset.type;
                this.handleChoice(choice);
            });
        });

        // Admin Features
        this.adminBtn.addEventListener('click', () => this.adminPanel.classList.remove('hidden'));
        this.closeAdminBtn.addEventListener('click', () => this.adminPanel.classList.add('hidden'));
        
        this.saveJsonBtn.addEventListener('click', () => {
            try {
                const newData = JSON.parse(this.jsonEditor.value);
                this.posts = newData;
                localStorage.setItem('info_disorder_posts', JSON.stringify(this.posts));
                this.fillWall();
                this.adminPanel.classList.add('hidden');
                this.showToast("牆面已更新！🚀");
            } catch (e) {
                alert("JSON 格式錯誤，請檢查！");
            }
        });

        this.resetJsonBtn.addEventListener('click', () => {
            if (confirm("確定要還原至預設內容嗎？這將清除您的所有更改。")) {
                this.posts = DEFAULT_POSTS;
                localStorage.removeItem('info_disorder_posts');
                this.jsonEditor.value = JSON.stringify(this.posts, null, 4);
                this.fillWall();
                this.adminPanel.classList.add('hidden');
                this.showToast("已還原至預設內容。");
            }
        });

        // Learning Mode Switching
        this.btnLearning.addEventListener('click', () => {
            const isLearningNow = this.learningSection.classList.contains('hidden');
            this.toggleLearningMode(isLearningNow);
        });

        this.btnResetLearning.addEventListener('click', () => this.resetLearningTask());

        this.setupDragAndDrop();
    }

    toggleLearningMode(enable) {
        if (enable) {
            this.wallSection.classList.add('hidden');
            this.learningSection.classList.remove('hidden');
            this.btnLearning.textContent = "📱 返回識讀牆";
            this.adminBtn.classList.add('hidden');
            this.linkPrevention.classList.remove('hidden'); // Ensure this stays visible
            this.isPaused = true;
        } else {
            this.wallSection.classList.remove('hidden');
            this.learningSection.classList.add('hidden');
            this.btnLearning.textContent = "🎓 學習模式";
            this.adminBtn.classList.remove('hidden');
            this.linkPrevention.classList.remove('hidden');
            this.isPaused = false;
        }
    }

    resetLearningTask() {
        const dragItems = document.querySelectorAll('.drag-item');
        dragItems.forEach(item => {
            // Move back to zone
            this.draggableZone.appendChild(item);
            
            // Reset styles and state
            item.classList.remove('dropped');
            item.setAttribute('draggable', 'true');
            item.style.cursor = 'grab';
        });

        // Hide feedback
        this.learningFeedback.classList.add('hidden');
    }

    setupDragAndDrop() {
        const dragItems = document.querySelectorAll('.drag-item');
        const dropZones = document.querySelectorAll('.circle, .intersection');

        dragItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('type', item.dataset.type);
                e.dataTransfer.setData('id', item.id);
                item.style.opacity = '0.5';
            });

            item.addEventListener('dragend', () => {
                item.style.opacity = '1';
            });
        });

        dropZones.forEach(zone => {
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
                
                const type = e.dataTransfer.getData('type');
                const itemId = e.dataTransfer.getData('id');
                const zoneId = zone.id;

                this.validateLearningDrop(type, zoneId, itemId);
            });
        });
    }

    validateLearningDrop(type, zoneId, itemId) {
        let isCorrect = false;
        let message = "";

        if (type === 'misinformation' && zoneId === 'drop-error') {
            isCorrect = true;
            message = "正確！錯誤資訊 (Misinformation) 是指帶有錯誤但無惡意的訊息。";
        } else if (type === 'malinformation' && zoneId === 'drop-malice') {
            isCorrect = true;
            message = "正確！惡意資訊 (Malinformation) 是指基於事實但帶有惡意意圖的訊息。";
        } else if (type === 'disinformation' && zoneId === 'drop-both') {
            isCorrect = true;
            message = "正確！不實資訊 (Disinformation) 是指刻意捏造且帶有誤導與惡意意圖的訊息。";
        } else {
            message = "位置不對喔，再回想一下這三種資訊的特徵差異！";
        }

        this.learningFeedback.classList.remove('hidden', 'feedback-success', 'feedback-error');
        this.learningFeedback.classList.add(isCorrect ? 'feedback-success' : 'feedback-error');
        this.learningFeedbackText.textContent = message;

        if (isCorrect) {
            this.playSound('correct');
            const item = document.getElementById(itemId);
            const zone = document.getElementById(zoneId);
            
            // Move item into the circle
            item.classList.add('dropped');
            zone.appendChild(item);
            
            item.setAttribute('draggable', 'false');
            item.style.cursor = 'default';
        } else {
            this.playSound('wrong');
        }
    }

    playSound(soundKey) {
        const sound = this.sounds[soundKey];
        if (sound) {
            sound.currentTime = 0; // Reset for rapid clicks
            sound.play();
        }
    }

    handleChoice(choice) {
        const isCorrect = choice === this.selectedPost.type;
        this.feedbackArea.classList.remove('hidden');
        
        if (isCorrect) {
            this.playSound('correct');
            this.feedbackStatus.textContent = "回答正確！";
            this.feedbackStatus.className = "status-badge status-correct";
            this.feedbackText.textContent = this.selectedPost.explanation;
            
            if (this.selectedCard) {
                this.replaceCard(this.selectedCard);
            }
        } else {
            this.playSound('wrong');
            this.feedbackStatus.textContent = "再試一次...";
            this.feedbackStatus.className = "status-badge status-wrong";
            this.feedbackText.textContent = "這則訊息的分類似乎不是這個喔，請再觀察看看。";
        }
    }

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    window.simulator = new InfoDisorderSimulator();
});
