window.RTLResponderNotification = {
    // Constants for notification messages
	NOTIFICATION_TEXT: {
        title: 'تحديث Claude RTL',
        updateMsg: 'تم تحديث الإضافة إلى الإصدار',
        whatNew: 'في هذا التحديث:',
        changes: 'إصلاح: كتل التعليمات البرمجية (Code) داخل الردود بالعربية تبقى الآن بتنسيق LTR (من اليسار إلى اليمين) وتُعرض بشكل صحيح، حتى عندما يكون النص المحيط بها RTL.',
        closeBtn: 'إغلاق'
	},

    show(currentVersion, lastVersion) {
        const forceShow = new URLSearchParams(window.location.search).get('showUpdateNotification') === 'true';

        if (lastVersion !== currentVersion || forceShow) {
            const texts = this.NOTIFICATION_TEXT;
            
            const notification = document.createElement('div');
            notification.className = 'rtl-update-notification';
            
            notification.innerHTML = `
            <h3>
                <img src="${chrome.runtime.getURL('icon48.png')}" alt="Claude RTL Icon">
                ${texts.title}
            </h3>
            <p>${texts.updateMsg} ${currentVersion}</p>
            <p>${texts.whatNew}</p>
            <p>${texts.changes}</p>
            <div class="button-container">
                <button id="close-notification">${texts.closeBtn}</button>
            </div>
            `;

            document.body.appendChild(notification);
            
            document.getElementById('close-notification').addEventListener('click', function() {
                notification.remove();
                if (!forceShow) {
                    chrome.storage.sync.set({lastVersion: currentVersion});
                }
            });
        }
    }
};
