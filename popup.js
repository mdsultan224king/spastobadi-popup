(function() {
    // চেক করা হচ্ছে এটি এডমিন প্যানেল কি না
    const checkAdmin = () => {
        const url = window.location.href;
        return url.includes('tds-admin') || 
               url.includes('admin') || 
               url.includes('article-edit') || 
               url.includes('dashboard') ||
               url.includes('editor');
    };

    if (checkAdmin()) {
        return; // এডমিন প্যানেল হলে কোড এখানেই থেমে যাবে
    }

    // কুকি (Cookie) চেক করার ফাংশন
    function getCookie(name) {
        let match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        if (match) return match[2];
        return null;
    }

    // কুকি সেট করার ফাংশন
    function setCookie(name, value, hours) {
        let d = new Date();
        d.setTime(d.getTime() + (hours * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/;SameSite=Lax";
    }

    // যদি ব্যবহারকারী ইতিমধ্যে পপআপটি বন্ধ করে থাকেন, তবে আর দেখাবে না
    if (getCookie('sbp_hide_popup') === 'true') {
        return;
    }

    // পপআপের HTML তৈরি
    const popupHTML = `
    <div id="spastobadi-popup" class="sbp-overlay">
        <div class="sbp-content">
            <span class="sbp-close" id="sbp-close-btn">&times;</span>
            <div class="sbp-header">
                <img src="/uploads/Untitled-1.png" alt="লোগো" class="sbp-logo">
                <h3>আমাদের সাথে যুক্ত থাকুন!</h3>
                <p>নিয়মিত সর্বশেষ আপডেট পেতে আমাদের ফেসবুক পেজ এবং ইউটিউব চ্যানেলে যুক্ত থাকুন।</p>
            </div>
            <div class="sbp-buttons">
                <a href="https://www.facebook.com/DailySpostobadi/" target="_blank" class="sbp-btn sbp-facebook">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    ফেসবুক পেজ
                </a>
                <a href="https://www.youtube.com/@SpastobadiNews" target="_blank" class="sbp-btn sbp-youtube">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    ইউটিউব চ্যানেল
                </a>
            </div>
            <div class="sbp-footer-opt">
                <button id="sbp-dont-show-btn">আজকের জন্য আর দেখাবেন না</button>
            </div>
        </div>
    </div>`;

    // পপআপের CSS স্টাইল
    const popupCSS = `
    .sbp-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.75); z-index: 999999; display: flex; justify-content: center; align-items: center; backdrop-filter: blur(4px); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.4s, visibility 0.4s; padding: 15px; box-sizing: border-box; }
    .sbp-overlay.sbp-show { opacity: 1; visibility: visible; pointer-events: auto; }
    .sbp-content { background: #fff; padding: 35px 25px 20px; border-radius: 20px; width: 100%; max-width: 380px; box-shadow: 0 15px 40px rgba(0,0,0,0.4); position: relative; transform: scale(0.8) translateY(-60px); opacity: 0; transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s; box-sizing: border-box; text-align: center; }
    .sbp-overlay.sbp-show .sbp-content { transform: scale(1) translateY(0); opacity: 1; }
    .sbp-close { position: absolute; top: 12px; right: 18px; font-size: 32px; cursor: pointer; color: #888; line-height: 1; transition: color 0.2s, transform 0.2s; }
    .sbp-close:hover { color: #222; transform: scale(1.1); }
    .sbp-logo { max-width: 140px; height: auto; margin: 0 auto 20px; display: block; }
    .sbp-header h3 { margin: 0 0 10px; color: #222; font-size: 22px; font-weight: bold; font-family: sans-serif; line-height: 1.3; }
    .sbp-header p { color: #555; font-size: 14px; line-height: 1.6; margin: 0 0 25px; font-family: sans-serif; }
    .sbp-buttons { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
    .sbp-btn { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 13px 20px; border-radius: 10px; text-decoration: none!important; font-weight: bold; font-size: 16px; font-family: sans-serif; color: #fff!important; transition: background 0.2s, transform 0.1s; box-sizing: border-box; width: 100%; }
    .sbp-btn:active { transform: scale(0.98); }
    .sbp-facebook { background: #1877F2; } .sbp-facebook:hover { background: #166FE5; }
    .sbp-youtube { background: #FF0000; } .sbp-youtube:hover { background: #E60000; }
    .sbp-footer-opt { border-top: 1px solid #eee; padding-top: 15px; margin-top: 10px; }
    #sbp-dont-show-btn { background: none; border: none; color: #777; font-size: 13px; cursor: pointer; font-family: sans-serif; text-decoration: underline; transition: color 0.2s; padding: 0; }
    #sbp-dont-show-btn:hover { color: #333; }

    @media only screen and (max-width: 480px) {
        .sbp-content { padding: 30px 18px 15px; border-radius: 16px; }
        .sbp-logo { max-width: 110px; margin-bottom: 15px; }
        .sbp-header h3 { font-size: 18px; margin-bottom: 8px; }
        .sbp-header p { font-size: 12.5px; line-height: 1.5; margin-bottom: 20px; padding: 0 5px; }
        .sbp-buttons { gap: 10px; margin-bottom: 15px; }
        .sbp-btn { padding: 11px 15px; font-size: 14.5px; border-radius: 8px; }
        .sbp-footer-opt { padding-top: 12px; }
        #sbp-dont-show-btn { font-size: 12px; }
        .sbp-close { top: 8px; right: 14px; font-size: 28px; }
    }`;

    // DOM পুরোপুরি লোড হওয়ার পর স্ক্রিপ্ট রান করানোর জন্য EventListener ব্যবহার করা হলো
    window.addEventListener('DOMContentLoaded', () => {
        // পেজে স্টাইল ও এইচটিএমএল যোগ করা
        const styleEl = document.createElement('style');
        styleEl.innerHTML = popupCSS;
        document.head.appendChild(styleEl);

        const divEl = document.createElement('div');
        divEl.innerHTML = popupHTML;
        document.body.appendChild(divEl);

        // ৫ সেকেন্ড পর পপআপ দেখানো
        setTimeout(function() {
            const overlay = document.getElementById('spastobadi-popup');
            if(overlay) {
                overlay.classList.add('sbp-show');
            }
        }, 5000); 

        // ক্লোজ ফাংশন (২৪ ঘণ্টার কুকি সেট করবে)
        function closeAndSavePreference() {
            setCookie('sbp_hide_popup', 'true', 24); // ২৪ ঘণ্টার জন্য কুকি সেভ
            const overlay = document.getElementById('spastobadi-popup');
            if(overlay) {
                overlay.classList.remove('sbp-show');
            }
        }

        // ইভেন্ট লিসেনারগুলো যুক্ত করা
        const closeBtn = document.getElementById('sbp-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                document.getElementById('spastobadi-popup').classList.remove('sbp-show');
            });
        }

        const dontShowBtn = document.getElementById('sbp-dont-show-btn');
        if (dontShowBtn) {
            dontShowBtn.addEventListener('click', closeAndSavePreference);
        }

        const mainPopup = document.getElementById('spastobadi-popup');
        if (mainPopup) {
            mainPopup.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('sbp-show');
                }
            });
        }
    });
})();
