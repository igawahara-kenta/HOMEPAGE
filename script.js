// ===== リアルタイム時計（日本時間） =====
function updateClock() {
    const now = new Date();
    
    // 日本時間（JST）に変換（UTC+9）
    const jstOffset = 9 * 60; // 9時間を分に変換
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const jstTime = new Date(utc + (jstOffset * 60000));
    
    // 時、分、秒を取得
    const hours = String(jstTime.getHours()).padStart(2, '0');
    const minutes = String(jstTime.getMinutes()).padStart(2, '0');
    const seconds = String(jstTime.getSeconds()).padStart(2, '0');
    
    // 年月日を取得
    const year = jstTime.getFullYear();
    const month = String(jstTime.getMonth() + 1).padStart(2, '0');
    const day = String(jstTime.getDate()).padStart(2, '0');
    
    // 曜日を取得（英語表記）
    const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const weekday = weekdays[jstTime.getDay()];
    
    // DOM要素を更新
    const hoursEl = document.querySelector('.time-hours');
    const minutesEl = document.querySelector('.time-minutes');
    const secondsEl = document.querySelector('.time-seconds');
    const yearEl = document.querySelector('.date-year');
    const monthEl = document.querySelector('.date-month');
    const dayEl = document.querySelector('.date-day');
    const weekdayEl = document.querySelector('.date-weekday');
    
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;
    if (yearEl) yearEl.textContent = year;
    if (monthEl) monthEl.textContent = month;
    if (dayEl) dayEl.textContent = day;
    if (weekdayEl) weekdayEl.textContent = weekday;
    
    // 秒が変わる時にアニメーション効果
    if (secondsEl) {
        secondsEl.style.transform = 'scale(1.1)';
        setTimeout(() => {
            secondsEl.style.transform = 'scale(1)';
        }, 200);
    }
}

// 時計を1秒ごとに更新
setInterval(updateClock, 1000);
// 初回実行
updateClock();

// ===== テーマ切り替え機能 =====
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const navbar = document.querySelector('.navbar');

// テーマ切り替えが存在することを確認
if (!themeToggle) {
    console.error('Theme toggle element not found');
} else {
    // ローカルストレージからテーマを読み込む（デフォルトはライトモード）
    const savedTheme = localStorage.getItem('theme') || '';
    if (savedTheme === 'light') {
        html.setAttribute('data-theme', 'light');
        themeToggle.checked = true;
    } else {
        html.removeAttribute('data-theme');
        themeToggle.checked = false;
    }

    // テーマ切り替えイベント
    themeToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        // チェック時はダークモード（data-theme="light"で暗い色）
        html.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        // チェック解除時はライトモード（デフォルトの明るい色）
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', '');
    }
    
    // スムーズなトランジション
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    // ナビゲーションバーのインラインスタイルを削除してCSS変数を適用
    if (navbar) {
        // インラインスタイルを削除してCSS変数に基づいた色を適用
        navbar.style.background = '';
        navbar.style.boxShadow = '';
        
        // スクロール位置に応じて再設定
        setTimeout(() => {
            const currentScroll = window.pageYOffset;
            const isDarkMode = html.getAttribute('data-theme') === 'light';
            
            if (currentScroll > 100) {
                if (isDarkMode) {
                    navbar.style.background = 'rgba(26, 26, 36, 0.95)';
                    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                    navbar.style.boxShadow = '0 2px 20px rgba(122, 95, 184, 0.15)';
                }
            } else {
                if (isDarkMode) {
                    navbar.style.background = 'rgba(26, 26, 36, 0.8)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.85)';
                }
                navbar.style.boxShadow = 'none';
            }
        }, 10);
    }
    });
}

// ===== ナビゲーション =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// ハンバーガーメニューのトグル
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// ナビゲーションリンククリック時にメニューを閉じる
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// スムーススクロール
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== スクロールアニメーション =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// アニメーション対象要素を監視
const animateElements = document.querySelectorAll('.about-card, .work-card, .section-title, .contact-form');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== ナビゲーションバーのスクロールエフェクト =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const isDarkMode = html.getAttribute('data-theme') === 'light';
    
    if (navbar) {
        if (currentScroll > 100) {
            if (isDarkMode) {
                // ダークモード
                navbar.style.background = 'rgba(26, 26, 36, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                // ライトモード
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(122, 95, 184, 0.15)';
            }
        } else {
            if (isDarkMode) {
                // ダークモード
                navbar.style.background = 'rgba(26, 26, 36, 0.8)';
            } else {
                // ライトモード
                navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            }
            navbar.style.boxShadow = 'none';
        }
    }
    
    lastScroll = currentScroll;
});

// ===== パララックス効果 =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-shape');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ===== マウスカーソルエフェクト =====
const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// スムーズなカーソル追従
function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// インタラクティブ要素でのカーソル拡大
const interactiveElements = document.querySelectorAll('a, button, .work-card, .about-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.background = 'rgba(155, 126, 217, 0.3)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'rgba(155, 126, 217, 0.1)';
    });
});

// カスタムカーソルのスタイルを追加
const style = document.createElement('style');
style.textContent = `
    .custom-cursor {
        width: 20px;
        height: 20px;
        border: 2px solid rgba(155, 126, 217, 0.5);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease, background 0.2s ease;
        transform: translate(-50%, -50%);
    }
    
    @media (max-width: 768px) {
        .custom-cursor {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// ===== フォーム送信処理 =====
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.querySelector('span').textContent;
    
    // 送信中のアニメーション
    submitButton.querySelector('span').textContent = '送信中...';
    submitButton.style.pointerEvents = 'none';
    
    // 送信成功のシミュレーション（実際の実装ではAPI呼び出しなど）
    setTimeout(() => {
        submitButton.querySelector('span').textContent = '送信完了！';
        submitButton.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
        
        // フォームリセット
        setTimeout(() => {
            contactForm.reset();
            submitButton.querySelector('span').textContent = originalText;
            submitButton.style.background = '';
            submitButton.style.pointerEvents = 'auto';
        }, 2000);
    }, 1500);
});

// ===== タイピングアニメーション（オプション） =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===== パーティクルエフェクト（マウスホバー時） =====
function createParticles(x, y) {
    const particleCount = 6;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.position = 'fixed';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = `hsl(${Math.random() * 60 + 250}, 70%, 70%)`;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9998';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2 + Math.random() * 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let px = x;
        let py = y;
        let opacity = 1;
        
        function animate() {
            px += vx;
            py += vy;
            opacity -= 0.02;
            
            particle.style.left = px + 'px';
            particle.style.top = py + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }
        
        animate();
    }
}

// ボタンにパーティクルエフェクトを追加
const buttons = document.querySelectorAll('.cta-button, .submit-button');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createParticles(x, y);
    });
});

// ===== スクロール進捗インジケーター =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(135deg, #9b7ed9 0%, #6b9bd1 100%);
    z-index: 10000;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ===== リサイズ時の処理 =====
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // リサイズ後の処理が必要な場合
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }, 250);
});

// ===== ページ読み込み時のアニメーション =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // ナビゲーションバーの初期色を設定
    if (navbar) {
        const currentScroll = window.pageYOffset;
        const isDarkMode = html.getAttribute('data-theme') === 'light';
        
        if (currentScroll > 100) {
            if (isDarkMode) {
                navbar.style.background = 'rgba(26, 26, 36, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(122, 95, 184, 0.15)';
            }
        } else {
            if (isDarkMode) {
                navbar.style.background = 'rgba(26, 26, 36, 0.8)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            }
            navbar.style.boxShadow = 'none';
        }
    }
});

// ===== ワークカードのホバーエフェクト強化 =====
const workCards = document.querySelectorAll('.work-card');
workCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== 背景シェイプのインタラクティブな動き =====
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.floating-shape');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 50;
        const y = (mouseY - 0.5) * speed * 50;
        
        shape.style.transform += ` translate(${x}px, ${y}px)`;
    });
});

// ===== セクションタイトルのアニメーション =====
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    title.addEventListener('mouseenter', () => {
        const underline = title.querySelector('.title-text::after');
        title.style.transform = 'translateX(10px)';
    });
    
    title.addEventListener('mouseleave', () => {
        title.style.transform = '';
    });
});

// ===== ランダムおみくじ機能 =====
const edmSongs = [
    {
        title: "One More Time",
        artist: "Daft Punk",
        year: 2000,
        jacket: "https://picsum.photos/500/500?random=1"
    },
    {
        title: "Levels",
        artist: "Avicii",
        year: 2011,
        jacket: "https://picsum.photos/500/500?random=2"
    },
    {
        title: "Titanium",
        artist: "David Guetta ft. Sia",
        year: 2011,
        jacket: "https://picsum.photos/500/500?random=3"
    },
    {
        title: "Wake Me Up",
        artist: "Avicii",
        year: 2013,
        jacket: "https://picsum.photos/500/500?random=4"
    },
    {
        title: "Clarity",
        artist: "Zedd ft. Foxes",
        year: 2012,
        jacket: "https://picsum.photos/500/500?random=5"
    },
    {
        title: "Animals",
        artist: "Martin Garrix",
        year: 2013,
        jacket: "https://picsum.photos/500/500?random=6"
    },
    {
        title: "Don't You Worry Child",
        artist: "Swedish House Mafia",
        year: 2012,
        jacket: "https://picsum.photos/500/500?random=7"
    },
    {
        title: "Faded",
        artist: "Alan Walker",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=8"
    },
    {
        title: "Lean On",
        artist: "Major Lazer & DJ Snake",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=9"
    },
    {
        title: "Something Just Like This",
        artist: "The Chainsmokers & Coldplay",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=10"
    },
    {
        title: "Alone",
        artist: "Marshmello",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=11"
    },
    {
        title: "Scared to Be Lonely",
        artist: "Martin Garrix & Dua Lipa",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=12"
    },
    {
        title: "The Middle",
        artist: "Zedd, Maren Morris & Grey",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=13"
    },
    {
        title: "Stay",
        artist: "Zedd & Alessia Cara",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=14"
    },
    {
        title: "Happier",
        artist: "Marshmello & Bastille",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=15"
    },
    {
        title: "Without You",
        artist: "Avicii ft. Sandro Cavazza",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=16"
    },
    {
        title: "Silence",
        artist: "Marshmello ft. Khalid",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=17"
    },
    {
        title: "Summer",
        artist: "Calvin Harris",
        year: 2014,
        jacket: "https://picsum.photos/500/500?random=18"
    },
    {
        title: "This Is What You Came For",
        artist: "Calvin Harris ft. Rihanna",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=19"
    },
    {
        title: "I Took A Pill In Ibiza",
        artist: "Mike Posner (Seeb Remix)",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=20"
    },
    {
        title: "Closer",
        artist: "The Chainsmokers ft. Halsey",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=21"
    },
    {
        title: "Don't Let Me Down",
        artist: "The Chainsmokers ft. Daya",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=22"
    },
    {
        title: "In the Name of Love",
        artist: "Martin Garrix & Bebe Rexha",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=23"
    },
    {
        title: "Cold Water",
        artist: "Major Lazer ft. Justin Bieber & MØ",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=24"
    },
    {
        title: "Let Me Love You",
        artist: "DJ Snake ft. Justin Bieber",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=25"
    },
    {
        title: "I Feel It Coming",
        artist: "The Weeknd ft. Daft Punk",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=26"
    },
    {
        title: "It Ain't Me",
        artist: "Kygo & Selena Gomez",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=27"
    },
    {
        title: "Friends",
        artist: "Marshmello & Anne-Marie",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=28"
    },
    {
        title: "One Kiss",
        artist: "Calvin Harris & Dua Lipa",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=29"
    },
    {
        title: "Promises",
        artist: "Calvin Harris & Sam Smith",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=30"
    },
    {
        title: "Giant",
        artist: "Calvin Harris & Rag'n'Bone Man",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=31"
    },
    {
        title: "I Found You",
        artist: "Benny Blanco & Calvin Harris",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=32"
    },
    {
        title: "We Found Love",
        artist: "Rihanna ft. Calvin Harris",
        year: 2011,
        jacket: "https://picsum.photos/500/500?random=33"
    },
    {
        title: "Sweet Nothing",
        artist: "Calvin Harris ft. Florence Welch",
        year: 2012,
        jacket: "https://picsum.photos/500/500?random=34"
    },
    {
        title: "I Need Your Love",
        artist: "Calvin Harris ft. Ellie Goulding",
        year: 2013,
        jacket: "https://picsum.photos/500/500?random=35"
    },
    {
        title: "Outside",
        artist: "Calvin Harris ft. Ellie Goulding",
        year: 2014,
        jacket: "https://picsum.photos/500/500?random=36"
    },
    {
        title: "How Deep Is Your Love",
        artist: "Calvin Harris & Disciples",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=37"
    },
    {
        title: "My Way",
        artist: "Calvin Harris",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=38"
    },
    {
        title: "Slide",
        artist: "Calvin Harris ft. Frank Ocean & Migos",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=39"
    },
    {
        title: "Feels",
        artist: "Calvin Harris ft. Pharrell Williams, Katy Perry & Big Sean",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=40"
    },
    {
        title: "Blame",
        artist: "Calvin Harris ft. John Newman",
        year: 2014,
        jacket: "https://picsum.photos/500/500?random=41"
    },
    {
        title: "Pray to God",
        artist: "Calvin Harris ft. HAIM",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=42"
    },
    {
        title: "Feel So Close",
        artist: "Calvin Harris",
        year: 2011,
        jacket: "https://picsum.photos/500/500?random=43"
    },
    {
        title: "Bounce",
        artist: "Calvin Harris",
        year: 2011,
        jacket: "https://picsum.photos/500/500?random=44"
    },
    {
        title: "We'll Be Coming Back",
        artist: "Calvin Harris ft. Example",
        year: 2012,
        jacket: "https://picsum.photos/500/500?random=45"
    },
    {
        title: "Let's Go",
        artist: "Calvin Harris ft. Ne-Yo",
        year: 2012,
        jacket: "https://picsum.photos/500/500?random=46"
    },
    {
        title: "Thinking About You",
        artist: "Calvin Harris ft. Ayah Marar",
        year: 2013,
        jacket: "https://picsum.photos/500/500?random=47"
    },
    {
        title: "Under Control",
        artist: "Calvin Harris & Alesso ft. Hurts",
        year: 2013,
        jacket: "https://picsum.photos/500/500?random=48"
    },
    {
        title: "Tremor",
        artist: "Dimitri Vegas & Like Mike & Martin Garrix",
        year: 2014,
        jacket: "https://picsum.photos/500/500?random=49"
    },
    {
        title: "Turn Down for What",
        artist: "DJ Snake & Lil Jon",
        year: 2014,
        jacket: "https://picsum.photos/500/500?random=50"
    },
    {
        title: "Hey Mama",
        artist: "David Guetta ft. Nicki Minaj, Bebe Rexha & Afrojack",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=51"
    },
    {
        title: "Where Are Ü Now",
        artist: "Jack Ü ft. Justin Bieber",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=52"
    },
    {
        title: "Sorry",
        artist: "Justin Bieber (Alan Walker Remix)",
        year: 2015,
        jacket: "https://picsum.photos/500/500?random=53"
    },
    {
        title: "Starboy",
        artist: "The Weeknd ft. Daft Punk",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=54"
    },
    {
        title: "Rockabye",
        artist: "Clean Bandit ft. Sean Paul & Anne-Marie",
        year: 2016,
        jacket: "https://picsum.photos/500/500?random=55"
    },
    {
        title: "Shape of You",
        artist: "Ed Sheeran (Major Lazer Remix)",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=56"
    },
    {
        title: "Despacito",
        artist: "Luis Fonsi & Daddy Yankee (Justin Bieber Remix)",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=57"
    },
    {
        title: "New Rules",
        artist: "Dua Lipa (KREAM Remix)",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=58"
    },
    {
        title: "Perfect",
        artist: "Ed Sheeran (Robin Schulz Remix)",
        year: 2017,
        jacket: "https://picsum.photos/500/500?random=59"
    },
    {
        title: "The Middle",
        artist: "Zedd, Maren Morris & Grey",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=60"
    },
    {
        title: "High Hopes",
        artist: "Panic! At The Disco (Kaskade Remix)",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=61"
    },
    {
        title: "Electricity",
        artist: "Dua Lipa & Silk City",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=62"
    },
    {
        title: "Better Now",
        artist: "Post Malone (Blinders Remix)",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=63"
    },
    {
        title: "Sicko Mode",
        artist: "Travis Scott (Skrillex Remix)",
        year: 2018,
        jacket: "https://picsum.photos/500/500?random=64"
    },
    {
        title: "Old Town Road",
        artist: "Lil Nas X (Diplo Remix)",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=65"
    },
    {
        title: "Señorita",
        artist: "Shawn Mendes & Camila Cabello (Tiesto Remix)",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=66"
    },
    {
        title: "Bad Guy",
        artist: "Billie Eilish (Steve Aoki Remix)",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=67"
    },
    {
        title: "Don't Start Now",
        artist: "Dua Lipa (Dom Dolla Remix)",
        year: 2019,
        jacket: "https://picsum.photos/500/500?random=68"
    },
    {
        title: "Levitating",
        artist: "Dua Lipa (The Blessed Madonna Remix)",
        year: 2020,
        jacket: "https://picsum.photos/500/500?random=69"
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd (Chromatics Remix)",
        year: 2020,
        jacket: "https://picsum.photos/500/500?random=70"
    }
];

// ===== beatmaniaIIDX曲データ =====
const iidxSongs = [
    { title: "Colors", artist: "dj TAKA", year: 1999, jacket: "https://picsum.photos/500/500?random=101" },
    { title: "V", artist: "dj TAKA", year: 2000, jacket: "https://picsum.photos/500/500?random=102" },
    { title: "mosaic", artist: "dj TAKA", year: 2001, jacket: "https://picsum.photos/500/500?random=103" },
    { title: "Abyss", artist: "dj TAKA", year: 2002, jacket: "https://picsum.photos/500/500?random=104" },
    { title: "quell -the seventh slave-", artist: "dj TAKA", year: 2003, jacket: "https://picsum.photos/500/500?random=105" },
    { title: "The Clear Blue Sky", artist: "dj TAKA", year: 2004, jacket: "https://picsum.photos/500/500?random=106" },
    { title: "Innocent Walls", artist: "Tatsh", year: 2005, jacket: "https://picsum.photos/500/500?random=107" },
    { title: "Xepher", artist: "Tatsh", year: 2006, jacket: "https://picsum.photos/500/500?random=108" },
    { title: "冥", artist: "Amon Amarth", year: 2007, jacket: "https://picsum.photos/500/500?random=109" },
    { title: "Red. by Full Metal Jacket", artist: "L.E.D.", year: 2008, jacket: "https://picsum.photos/500/500?random=110" },
    { title: "The Sampling Paradise", artist: "L.E.D.", year: 2009, jacket: "https://picsum.photos/500/500?random=111" },
    { title: "Heaven is a '57 Metallic Gray", artist: "kors k", year: 2010, jacket: "https://picsum.photos/500/500?random=112" },
    { title: "SigSig", artist: "kors k", year: 2011, jacket: "https://picsum.photos/500/500?random=113" },
    { title: "FIRE FIRE", artist: "kors k", year: 2012, jacket: "https://picsum.photos/500/500?random=114" },
    { title: "L'amour et la liberté", artist: "Darwin", year: 2013, jacket: "https://picsum.photos/500/500?random=115" },
    { title: "Second Heaven", artist: "Ryu☆", year: 2014, jacket: "https://picsum.photos/500/500?random=116" },
    { title: "Sakura Reflection", artist: "P*Light", year: 2015, jacket: "https://picsum.photos/500/500?random=117" },
    { title: "Bad Maniacs", artist: "kors k", year: 2016, jacket: "https://picsum.photos/500/500?random=118" },
    { title: "Elemental Creation", artist: "dj TAKA", year: 2017, jacket: "https://picsum.photos/500/500?random=119" },
    { title: "Dual Strikers", artist: "L.E.D.", year: 2018, jacket: "https://picsum.photos/500/500?random=120" },
    { title: "Ganymede", artist: "kors k", year: 2019, jacket: "https://picsum.photos/500/500?random=121" },
    { title: "The World of Sound", artist: "dj TAKA", year: 2020, jacket: "https://picsum.photos/500/500?random=122" },
    { title: "Spica", artist: "wac", year: 2001, jacket: "https://picsum.photos/500/500?random=123" },
    { title: "PARANOiA", artist: "180", year: 1999, jacket: "https://picsum.photos/500/500?random=124" },
    { title: "PARANOiA MAX", artist: "190", year: 2000, jacket: "https://picsum.photos/500/500?random=125" },
    { title: "PARANOiA Rebirth", artist: "190'", year: 2001, jacket: "https://picsum.photos/500/500?random=126" },
    { title: "PARANOiA Revolution", artist: "190'", year: 2002, jacket: "https://picsum.photos/500/500?random=127" },
    { title: "PARANOiA EVOLUTION", artist: "190'", year: 2003, jacket: "https://picsum.photos/500/500?random=128" },
    { title: "PARANOiA Survivor", artist: "190'", year: 2004, jacket: "https://picsum.photos/500/500?random=129" },
    { title: "PARANOiA MAX～DIRTY MIX～", artist: "190'", year: 2005, jacket: "https://picsum.photos/500/500?random=130" },
    { title: "AA", artist: "dj TAKA", year: 2006, jacket: "https://picsum.photos/500/500?random=131" },
    { title: "I'm so Happy", artist: "Ryu☆", year: 2007, jacket: "https://picsum.photos/500/500?random=132" },
    { title: "Luv Can Save U", artist: "kors k", year: 2008, jacket: "https://picsum.photos/500/500?random=133" },
    { title: "CaptivAte～裁き～", artist: "SYUN", year: 2009, jacket: "https://picsum.photos/500/500?random=134" },
    { title: "CaptivAte～覚醒～", artist: "SYUN", year: 2010, jacket: "https://picsum.photos/500/500?random=135" },
    { title: "CaptivAte～浄化～", artist: "SYUN", year: 2011, jacket: "https://picsum.photos/500/500?random=136" },
    { title: "Empire of the Sun", artist: "dj TAKA", year: 2012, jacket: "https://picsum.photos/500/500?random=137" },
    { title: "Time to Air", artist: "dj TAKA", year: 2013, jacket: "https://picsum.photos/500/500?random=138" },
    { title: "Daisuke", artist: "dj TAKA", year: 2014, jacket: "https://picsum.photos/500/500?random=139" },
    { title: "AA", artist: "dj TAKA", year: 2015, jacket: "https://picsum.photos/500/500?random=140" },
    { title: "I'm so Happy", artist: "Ryu☆", year: 2016, jacket: "https://picsum.photos/500/500?random=141" },
    { title: "Luv Can Save U", artist: "kors k", year: 2017, jacket: "https://picsum.photos/500/500?random=142" },
    { title: "Empire of the Sun", artist: "dj TAKA", year: 2012, jacket: "https://picsum.photos/500/500?random=137" },
    { title: "Time to Air", artist: "dj TAKA", year: 2013, jacket: "https://picsum.photos/500/500?random=138" },
    { title: "Daisuke", artist: "dj TAKA", year: 2014, jacket: "https://picsum.photos/500/500?random=139" },
    { title: "AA", artist: "dj TAKA", year: 2015, jacket: "https://picsum.photos/500/500?random=140" },
    { title: "I'm so Happy", artist: "Ryu☆", year: 2016, jacket: "https://picsum.photos/500/500?random=141" },
    { title: "Luv Can Save U", artist: "kors k", year: 2017, jacket: "https://picsum.photos/500/500?random=142" },
    { title: "CaptivAte～裁き～", artist: "SYUN", year: 2018, jacket: "https://picsum.photos/500/500?random=143" },
    { title: "CaptivAte～覚醒～", artist: "SYUN", year: 2019, jacket: "https://picsum.photos/500/500?random=144" },
    { title: "CaptivAte～浄化～", artist: "SYUN", year: 2020, jacket: "https://picsum.photos/500/500?random=145" },
    { title: "Todestrieb", artist: "dj TAKA", year: 2011, jacket: "https://picsum.photos/500/500?random=146" },
    { title: "AA", artist: "dj TAKA", year: 2006, jacket: "https://picsum.photos/500/500?random=147" },
    { title: "I'm so Happy", artist: "Ryu☆", year: 2007, jacket: "https://picsum.photos/500/500?random=148" },
    { title: "Luv Can Save U", artist: "kors k", year: 2008, jacket: "https://picsum.photos/500/500?random=149" },
    { title: "Empire of the Sun", artist: "dj TAKA", year: 2012, jacket: "https://picsum.photos/500/500?random=150" },
    { title: "Time to Air", artist: "dj TAKA", year: 2013, jacket: "https://picsum.photos/500/500?random=151" },
    { title: "Daisuke", artist: "dj TAKA", year: 2014, jacket: "https://picsum.photos/500/500?random=152" },
    { title: "Spica", artist: "wac", year: 2001, jacket: "https://picsum.photos/500/500?random=153" },
    { title: "PARANOiA", artist: "180", year: 1999, jacket: "https://picsum.photos/500/500?random=154" },
    { title: "PARANOiA MAX", artist: "190", year: 2000, jacket: "https://picsum.photos/500/500?random=155" },
    { title: "PARANOiA Rebirth", artist: "190'", year: 2001, jacket: "https://picsum.photos/500/500?random=156" },
    { title: "PARANOiA Revolution", artist: "190'", year: 2002, jacket: "https://picsum.photos/500/500?random=157" },
    { title: "PARANOiA EVOLUTION", artist: "190'", year: 2003, jacket: "https://picsum.photos/500/500?random=158" },
    { title: "PARANOiA Survivor", artist: "190'", year: 2004, jacket: "https://picsum.photos/500/500?random=159" },
    { title: "PARANOiA MAX～DIRTY MIX～", artist: "190'", year: 2005, jacket: "https://picsum.photos/500/500?random=160" },
    { title: "Todestrieb", artist: "dj TAKA", year: 2011, jacket: "https://picsum.photos/500/500?random=161" },
    { title: "AA", artist: "dj TAKA", year: 2006, jacket: "https://picsum.photos/500/500?random=162" },
    { title: "I'm so Happy", artist: "Ryu☆", year: 2007, jacket: "https://picsum.photos/500/500?random=163" },
    { title: "Luv Can Save U", artist: "kors k", year: 2008, jacket: "https://picsum.photos/500/500?random=164" },
    { title: "Empire of the Sun", artist: "dj TAKA", year: 2012, jacket: "https://picsum.photos/500/500?random=165" },
    { title: "Time to Air", artist: "dj TAKA", year: 2013, jacket: "https://picsum.photos/500/500?random=166" },
    { title: "Daisuke", artist: "dj TAKA", year: 2014, jacket: "https://picsum.photos/500/500?random=167" },
    { title: "Spica", artist: "wac", year: 2001, jacket: "https://picsum.photos/500/500?random=168" },
    { title: "PARANOiA", artist: "180", year: 1999, jacket: "https://picsum.photos/500/500?random=169" },
    { title: "PARANOiA MAX", artist: "190", year: 2000, jacket: "https://picsum.photos/500/500?random=170" },
    { title: "PARANOiA Rebirth", artist: "190'", year: 2001, jacket: "https://picsum.photos/500/500?random=171" },
    { title: "PARANOiA Revolution", artist: "190'", year: 2002, jacket: "https://picsum.photos/500/500?random=172" },
    { title: "PARANOiA EVOLUTION", artist: "190'", year: 2003, jacket: "https://picsum.photos/500/500?random=173" },
    { title: "PARANOiA Survivor", artist: "190'", year: 2004, jacket: "https://picsum.photos/500/500?random=174" },
    { title: "PARANOiA MAX～DIRTY MIX～", artist: "190'", year: 2005, jacket: "https://picsum.photos/500/500?random=175" }
];

const omikujiButton = document.getElementById('omikuji-button');
const omikujiResult = document.getElementById('omikuji-result');
const iidxButton = document.getElementById('iidx-button');
const iidxResult = document.getElementById('iidx-result');

function getRandomSong() {
    const randomIndex = Math.floor(Math.random() * edmSongs.length);
    return edmSongs[randomIndex];
}

function getRandomIidxSong() {
    const randomIndex = Math.floor(Math.random() * iidxSongs.length);
    return iidxSongs[randomIndex];
}

// 画像の明るさを判定する関数（下半分の平均明るさを計算）
function calculateBrightness(img) {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.drawImage(img, 0, 0);
        
        // 下半分のピクセルデータを取得
        const imageData = ctx.getImageData(0, Math.floor(img.height / 2), img.width, Math.floor(img.height / 2));
        const data = imageData.data;
        
        let totalBrightness = 0;
        let pixelCount = 0;
        
        // RGB値から明るさを計算（0-255）
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            // 明るさの計算式: (0.299*R + 0.587*G + 0.114*B)
            const brightness = (0.299 * r + 0.587 * g + 0.114 * b);
            totalBrightness += brightness;
            pixelCount++;
        }
        
        const averageBrightness = totalBrightness / pixelCount;
        resolve(averageBrightness);
    });
}

function displayResult(song, skipBrightnessCheck = false) {
    omikujiResult.innerHTML = `
        <div class="result-content">
            <div class="result-jacket">
                <img src="${song.jacket}" alt="${song.title}" onerror="this.src='https://via.placeholder.com/500?text=No+Image'">
                <div class="result-overlay">
                    <div class="result-info">
                        <h3 class="result-title">${song.title}</h3>
                        <p class="result-artist">${song.artist}</p>
                        <p class="result-year">${song.year}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // アニメーション中は明るさ判定をスキップ
    if (skipBrightnessCheck) {
        return;
    }
    
    // 画像の読み込み完了後に明るさを判定
    const img = omikujiResult.querySelector('.result-jacket img');
    const resultInfo = omikujiResult.querySelector('.result-info');
    
    if (img.complete) {
        checkBrightness(img, resultInfo);
    } else {
        img.addEventListener('load', () => {
            checkBrightness(img, resultInfo);
        });
    }
}

function checkBrightness(img, resultInfo) {
    calculateBrightness(img).then(brightness => {
        const resultJacket = resultInfo.closest('.result-jacket');
        // 明るさが128未満（暗い）の場合は、テキストを明るく表示
        if (brightness < 128) {
            resultInfo.classList.add('bright-text');
            if (resultJacket) {
                resultJacket.classList.add('dark-jacket');
            }
        } else {
            resultInfo.classList.remove('bright-text');
            if (resultJacket) {
                resultJacket.classList.remove('dark-jacket');
            }
        }
    }).catch(() => {
        // エラー時はデフォルト（暗いテキスト）を使用
        resultInfo.classList.remove('bright-text');
        const resultJacket = resultInfo.closest('.result-jacket');
        if (resultJacket) {
            resultJacket.classList.remove('dark-jacket');
        }
    });
}

function animateResult() {
    // アニメーション効果：複数の曲を高速で切り替え
    let count = 0;
    const maxCount = 20;
    const interval = 50;
    
    const animationInterval = setInterval(() => {
        const randomSong = getRandomSong();
        // アニメーション中は明るさ判定をスキップ（パフォーマンス向上）
        displayResult(randomSong, true);
        count++;
        
        if (count >= maxCount) {
            clearInterval(animationInterval);
            // 最終結果を表示（明るさ判定を実行）
            const finalSong = getRandomSong();
            displayResult(finalSong, false);
            
            // ボタンを再度有効化
            omikujiButton.disabled = false;
            omikujiButton.classList.remove('loading');
            omikujiButton.querySelector('span').textContent = 'もう一度抽選する';
        }
    }, interval);
}

omikujiButton.addEventListener('click', () => {
    // ボタンを無効化
    omikujiButton.disabled = true;
    omikujiButton.classList.add('loading');
    omikujiButton.querySelector('span').textContent = '抽選中...';
    
    // アニメーション開始
    setTimeout(() => {
        animateResult();
    }, 300);
});

// ===== beatmaniaIIDX抽選機能 =====
function displayIidxResult(song, skipBrightnessCheck = false) {
    iidxResult.innerHTML = `
        <div class="result-content">
            <div class="result-jacket">
                <img src="${song.jacket}" alt="${song.title}" onerror="this.src='https://via.placeholder.com/500?text=No+Image'">
                <div class="result-overlay">
                    <div class="result-info">
                        <h3 class="result-title">${song.title}</h3>
                        <p class="result-artist">${song.artist}</p>
                        <p class="result-year">${song.year}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // アニメーション中は明るさ判定をスキップ
    if (skipBrightnessCheck) {
        return;
    }
    
    // 画像の読み込み完了後に明るさを判定
    const img = iidxResult.querySelector('.result-jacket img');
    const resultInfo = iidxResult.querySelector('.result-info');
    
    if (img && resultInfo) {
        if (img.complete) {
            checkBrightness(img, resultInfo);
        } else {
            img.addEventListener('load', () => {
                checkBrightness(img, resultInfo);
            });
        }
    }
}

function animateIidxResult() {
    // アニメーション効果：複数の曲を高速で切り替え
    let count = 0;
    const maxCount = 20;
    const interval = 50;
    
    const animationInterval = setInterval(() => {
        const randomSong = getRandomIidxSong();
        // アニメーション中は明るさ判定をスキップ（パフォーマンス向上）
        displayIidxResult(randomSong, true);
        count++;
        
        if (count >= maxCount) {
            clearInterval(animationInterval);
            // 最終結果を表示（明るさ判定を実行）
            const finalSong = getRandomIidxSong();
            displayIidxResult(finalSong, false);
            
            // ボタンを再度有効化
            if (iidxButton) {
                iidxButton.disabled = false;
                iidxButton.classList.remove('loading');
                iidxButton.querySelector('span').textContent = 'もう一度抽選する';
            }
        }
    }, interval);
}

if (iidxButton) {
    iidxButton.addEventListener('click', () => {
        // ボタンを無効化
        iidxButton.disabled = true;
        iidxButton.classList.add('loading');
        iidxButton.querySelector('span').textContent = '抽選中...';
        
        // アニメーション開始
        setTimeout(() => {
            animateIidxResult();
        }, 300);
    });
}

// ===== 会社情報タブ機能 =====
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // すべてのタブボタンとタブペインからactiveクラスを削除
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // クリックされたタブボタンと対応するタブペインにactiveクラスを追加
        button.classList.add('active');
        const targetPane = document.getElementById(`tab-${targetTab}`);
        if (targetPane) {
            targetPane.classList.add('active');
        }
    });
});

// ===== おえかき機能 =====
const canvas = document.getElementById('drawing-canvas');
const clearBtn = document.getElementById('clear-btn');
const saveBtn = document.getElementById('save-btn');
const brushSizeInput = document.getElementById('brush-size');
const brushSizeValue = document.getElementById('brush-size-value');
const brushColorInput = document.getElementById('brush-color');

if (canvas) {
    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    // Canvasサイズの設定
    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        
        // 高解像度ディスプレイ対応
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        
        // 背景を白に設定
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, rect.width, rect.height);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 描画開始
    function startDrawing(e) {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        lastX = (e.clientX || e.touches[0].clientX) - rect.left;
        lastY = (e.clientY || e.touches[0].clientY) - rect.top;
    }

    // 描画中
    function draw(e) {
        if (!isDrawing) return;
        
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const currentX = (e.clientX || e.touches[0].clientX) - rect.left;
        const currentY = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(currentX, currentY);
        ctx.strokeStyle = brushColorInput.value;
        ctx.lineWidth = brushSizeInput.value;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        lastX = currentX;
        lastY = currentY;
    }

    // 描画終了
    function stopDrawing() {
        if (isDrawing) {
            isDrawing = false;
        }
    }

    // マウスイベント
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // タッチイベント（モバイル対応）
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrawing(e);
    });
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        draw(e);
    });
    canvas.addEventListener('touchend', (e) => {
        e.preventDefault();
        stopDrawing();
    });

    // クリアボタン
    clearBtn.addEventListener('click', () => {
        const rect = canvas.getBoundingClientRect();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, rect.width, rect.height);
    });

    // 保存ボタン
    saveBtn.addEventListener('click', () => {
        const dataURL = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'drawing-' + Date.now() + '.png';
        link.href = dataURL;
        link.click();
    });

    // ブラシサイズの表示更新
    brushSizeInput.addEventListener('input', (e) => {
        brushSizeValue.textContent = e.target.value;
    });

    // 初期ブラシサイズの表示
    brushSizeValue.textContent = brushSizeInput.value;
}

console.log('✨ Modern Portfolio Website Loaded Successfully!');

