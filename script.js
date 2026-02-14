// ===== GAME DATA =====
const scenes = {
    scene1: {
        image: "https://lh3.googleusercontent.com/gg-dl/AOI_d_8wn0D4nbIgRVXBgr95-fxbpXDiXmCtbaQmYUjqrbLdWzlN6lOkyX6A6VIZSj54S6g8kO1odVqVO_8FGrqkvkLtrRfYnCSEMkt0XRZ-y1fhD6zqc-bJ0PvS4lk5ulc0QoNtSinnNIRp3ZKR2lhBK9XoevnsdturbLumJcVWXKTVzy53jw=s1024-rj",
        text: "14 февраля. Вы просыпаетесь в своей квартире. За окном серый зимний день. Сегодня — День Валентина... но что-то не так. Воздух словно давит на грудь, и тишина кажется зловещей.",
        choices: [
            { text: "🚶 Пойти гулять на улицу", next: "scene2" },
            { text: "🏠 Остаться дома", next: "ending_first" }
        ]
    },
    scene2: {
        image: "https://lh3.googleusercontent.com/gg-dl/AOI_d_9-oGRAc_Xh1Bd0SFFizG6DZmPeMqcLMb9xTdJgqcPTnuPtmc_rOZaiD-a_YWCvU8d-aSoLLsnBw7jVFJSwL_ZP64RLOZFiiLY3m9fGYxu1j48mvD00_KZ-F_FNE3V6l6Cf5z0UoHuTkcRBKL1jRcRTGNKoMu7FFr3JRFbG6aln_NvRNg=s1024-rj",
        text: "Вы выходите на улицу. Город выглядит иначе — старые здания, красные флаги... Вы оглядываетесь. Это не ваш город. Это... Москва. Но не та Москва, которую вы знаете. Впереди вы видите два пути.",
        choices: [
            { text: "🎪 Пойти на фестиваль", next: "ending_medium" },
            { text: "🏛️ Пойти в Кремль", next: "scene3" }
        ]
    },
    scene3: {
        image: "https://lh3.googleusercontent.com/gg-dl/AOI_d_8EmG28WqVjh6uPl7WWMj6ZFhHMP8NzyvYNy-BS5oW1nt1DH5BARrcqN1ZXz_SMnx-lrFwD8soJ9M71CVBoFqwMfO5QUGE-KLzdgHwalX1M4zIzY1oBUT4g7hIQup_AXxSRhYldSQSOHGSNZzDRJGmdlCFZt9S2v2UdjfEhiRo0G8TD=s1024-rj",
        text: "Вы оказываетесь в Кремле. Перед вами — военный штаб. Генералы ждут вашего решения. На карте — линия фронта. Враг наступает. Миллионы жизней зависят от вашего слова...",
        choices: [
            { text: "⚔️ Дать приказ войскам продвигаться", next: "ending_good" },
            { text: "🛡️ Ничего не говорить, держать оборону Москвы", next: "scene4" }
        ]
    },
    scene4: {
        image: "https://lh3.googleusercontent.com/gg-dl/AOI_d_9cveCBzl4IfD4BoKmykb_ZngEIOY76ZrZ0ww0aQKmD4iV7AZJJI-lIblSvv0MhInGxKrKJGNuqihXvZ0NDqsvah3O9-8DKr4e6JHPjEc4wnGlMhvbelKxmT6my0AEQ9LLhHDoP2tF-BJA4yqcfveCwI_BfD9m4CbnoaZfP3KbQ0QXrlw=s1024-rj",
        text: "Грохот артиллерии сотрясает стены. Стёкла дрожат от взрывов. Пыль сыплется с потолка. Снаряды ложатся всё ближе и ближе... Земля дрожит под ногами.",
        effects: ["shake", "flash"],
        choices: [
            { text: "💂 Пойти к охране", next: "scene5" },
            { text: "🏠 Остаться на месте", next: "ending_bomb" }
        ]
    },
    scene5: {
        image: "https://lh3.googleusercontent.com/gg-dl/AOI_d__q1yNYSqiBsXug6Kq6ordBYlKSDpFfR75BJ53sPSpMIrVimqd6ERqd56xYBmATpwZ5YLBis-ZSxmSO3xI7efx8eNZinHXApvLwUy-GdQMdGf41XjlCN-buJplUjye1EUkbjCw057M2j13lser3zpxGZKBsFNt18ABQCSB7qFF8lAxAug=s1024-rj",
        text: "О боже мой...",
        interimText: true,
        interimDuration: 3000,
        nextAfterInterim: "ending_ussr"
    }
};

const endings = {
    ending_first: {
        type: "first",
        typeLabel: "ПЕРВАЯ КОНЦОВКА",
        title: "КОНЕЦ",
        text: "Вы остались дома. Ничего не произошло. День Валентина прошёл тихо и незаметно, как и множество дней до этого. Вы так и не узнали, что ждало вас за порогом..."
    },
    ending_medium: {
        type: "medium",
        typeLabel: "СРЕДНЯЯ КОНЦОВКА",
        title: "В СССР НЕ БЫЛО ДНЯ ВАЛЕНТИНА",
        text: "Вы пришли на фестиваль, но вместо праздника любви вас встретили красные транспаранты и марши. В Советском Союзе не было Дня Святого Валентина. Здесь празднуют только День Красной Армии."
    },
    ending_good: {
        type: "good",
        typeLabel: "ХОРОШАЯ КОНЦОВКА",
        title: "ПОБЕДА!",
        text: "Вы выиграли Вторую мировую войну! Войска воодушевились вашими речами и пошли воевать. Было переброшено 10 миллионов войск на фронт. Враг был разгромлен, и мир восстановлен."
    },
    ending_bomb: {
        type: "bad",
        typeLabel: "ПЛОХАЯ КОНЦОВКА",
        title: "УНИЧТОЖЕНИЕ",
        text: "По вашему дому прилетела бомба. Взрыв разнёс всё в щепки. Вы не успели даже осознать, что произошло. Тьма поглотила всё..."
    },
    ending_ussr: {
        type: "bad",
        typeLabel: "ФИНАЛЬНАЯ КОНЦОВКА",
        title: "ВЫ УМЕРЛИ",
        text: "Советский Союз развалился. Всё, за что вы боролись, оказалось тщетным. История написала свой неумолимый приговор. Империя рухнула, и вместе с ней — ваша судьба."
    }
};

// ===== GAME STATE =====
let currentScene = null;
let typewriterInterval = null;
let audioCtx = null;

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('particles-container');
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ===== AUDIO CONTEXT ===== 
function initAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}

function playHorrorSound() {
    if (!audioCtx) return;

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(80, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 2);

    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 2);
}

function playExplosionSound() {
    if (!audioCtx) return;

    const bufferSize = audioCtx.sampleRate * 1.5;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.3));
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, audioCtx.currentTime);

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    source.start();
}

function playTransitionSound() {
    if (!audioCtx) return;

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.5);

    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.5);
}

// ===== TYPEWRITER EFFECT =====
function typewriterEffect(element, text, callback) {
    if (typewriterInterval) clearInterval(typewriterInterval);

    element.innerHTML = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';

    typewriterInterval = setInterval(() => {
        if (i < text.length) {
            element.textContent = text.substring(0, i + 1);
            element.appendChild(cursor);
            i++;
        } else {
            clearInterval(typewriterInterval);
            typewriterInterval = null;
            setTimeout(() => {
                if (cursor.parentNode) cursor.remove();
                if (callback) callback();
            }, 500);
        }
    }, 35);
}

// ===== SCREEN TRANSITIONS =====
function switchScreen(from, to) {
    const fromEl = document.getElementById(from);
    const toEl = document.getElementById(to);

    fromEl.classList.remove('active');
    setTimeout(() => {
        toEl.classList.add('active');
    }, 800);
}

// ===== START GAME =====
function startGame() {
    initAudio();
    playHorrorSound();
    switchScreen('title-screen', 'game-screen');
    setTimeout(() => {
        loadScene('scene1');
    }, 1000);
}

// ===== LOAD SCENE =====
function loadScene(sceneId) {
    currentScene = sceneId;
    const scene = scenes[sceneId];

    if (!scene) {
        showEnding(sceneId);
        return;
    }

    const imgContainer = document.getElementById('scene-image-container');
    const img = document.getElementById('scene-image');
    const textEl = document.getElementById('scene-text');
    const choicesEl = document.getElementById('choices-container');

    // Clear previous
    choicesEl.innerHTML = '';
    textEl.innerHTML = '';

    // Reset image
    img.classList.remove('loaded', 'horror-filter');

    // Load new image
    img.src = scene.image;
    img.onload = () => {
        setTimeout(() => img.classList.add('loaded'), 100);
    };

    // Apply horror filter for later scenes
    if (['scene4', 'scene5'].includes(sceneId)) {
        img.classList.add('horror-filter');
    }

    // Apply effects
    if (scene.effects) {
        scene.effects.forEach(effect => {
            if (effect === 'shake') {
                document.getElementById('game-screen').classList.add('shake');
                playExplosionSound();
                setTimeout(() => {
                    document.getElementById('game-screen').classList.remove('shake');
                }, 600);
            }
            if (effect === 'flash') {
                const flash = document.createElement('div');
                flash.className = 'flash-overlay';
                document.body.appendChild(flash);
                setTimeout(() => flash.remove(), 500);
            }
        });
    }

    // Typewriter text
    playTransitionSound();
    typewriterEffect(textEl, scene.text, () => {
        if (scene.interimText) {
            // Show interim text then auto-proceed
            setTimeout(() => {
                // Fade to black with text
                const fadeEl = document.createElement('div');
                fadeEl.className = 'fade-black';

                const interimTextEl = document.createElement('div');
                interimTextEl.className = 'interim-text';
                interimTextEl.textContent = scene.text;
                fadeEl.appendChild(interimTextEl);

                document.body.appendChild(fadeEl);
                playHorrorSound();

                setTimeout(() => {
                    fadeEl.remove();
                    showEnding(scene.nextAfterInterim);
                }, scene.interimDuration + 1000);
            }, 1500);
        } else if (scene.choices) {
            // Show choices
            scene.choices.forEach(choice => {
                const btn = document.createElement('button');
                btn.className = 'choice-btn';
                btn.innerHTML = choice.text;
                btn.onclick = () => {
                    initAudio();
                    playTransitionSound();

                    // Disable all buttons
                    document.querySelectorAll('.choice-btn').forEach(b => {
                        b.style.pointerEvents = 'none';
                        b.style.opacity = '0.3';
                    });
                    btn.style.opacity = '1';
                    btn.style.borderColor = 'var(--blood-bright)';

                    // Transition
                    setTimeout(() => {
                        if (endings[choice.next]) {
                            showEnding(choice.next);
                        } else {
                            // Fade effect
                            const img = document.getElementById('scene-image');
                            img.style.transition = 'filter 0.8s ease';
                            img.style.filter = 'brightness(0)';

                            setTimeout(() => {
                                img.style.transition = '';
                                loadScene(choice.next);
                            }, 800);
                        }
                    }, 600);
                };
                choicesEl.appendChild(btn);
            });
        }
    });
}

// ===== SHOW ENDING =====
function showEnding(endingId) {
    const ending = endings[endingId];
    if (!ending) return;

    const typeEl = document.getElementById('ending-type');
    const titleEl = document.getElementById('ending-title');
    const textEl = document.getElementById('ending-text');

    typeEl.textContent = ending.typeLabel;
    typeEl.className = 'ending-type ' + ending.type;
    titleEl.textContent = ending.title;
    textEl.textContent = ending.text;

    switchScreen('game-screen', 'ending-screen');

    if (ending.type === 'bad') {
        playHorrorSound();
    }
}

// ===== RESTART =====
function restartGame() {
    switchScreen('ending-screen', 'title-screen');

    // Reset game screen state
    const img = document.getElementById('scene-image');
    img.src = '';
    img.style.filter = '';
    img.style.transition = '';
    document.getElementById('scene-text').innerHTML = '';
    document.getElementById('choices-container').innerHTML = '';
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
});
