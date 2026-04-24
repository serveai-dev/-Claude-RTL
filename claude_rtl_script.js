class RTLResponder {
    constructor() {
        this.isExtensionEnabled = true;
        this.isInputBoxRTLEnabled = true;
        this.currentVersion = chrome.runtime.getManifest().version;
        
        this.initializeExtension();
    }

    initializeExtension() {
        this.loadSettings();
        this.setupEventListeners();
        this.setupMutationObserver();
    }

    loadSettings() {
        chrome.storage.sync.get(
            ['extensionEnabled', 'inputBoxRTLEnabled', 'lastVersion'], 
            (result) => {
                this.isExtensionEnabled = result.extensionEnabled !== false;
                this.isInputBoxRTLEnabled = result.inputBoxRTLEnabled !== false;
                this.updateClaudeResponses();
                RTLResponderNotification.show(this.currentVersion, result.lastVersion);
            }
        );
    }

    setupEventListeners() {
        chrome.storage.onChanged.addListener((changes, namespace) => {
            for (let key in changes) {
                if (key === 'extensionEnabled') {
                    this.isExtensionEnabled = changes[key].newValue;
                } else if (key === 'inputBoxRTLEnabled') {
                    this.isInputBoxRTLEnabled = changes[key].newValue;
                }
            }
            this.updateClaudeResponses();
        });
    }

    setupMutationObserver() {
        const observer = new MutationObserver(() => this.updateClaudeResponses());
        observer.observe(document.body, { childList: true, subtree: true });
    }

    makeRTL(element) {
        if (this.isExtensionEnabled && RTLResponderUtils.containsRTLText(element.textContent)) {
            RTLResponderUtils.applyRTLStyles(element);
        } else {
            RTLResponderUtils.resetElementStyles(element);
        }
    }

    updateClaudeResponses() {
        const selectors = RTLResponderConstants.SELECTORS;
        const elements = {
            responses: document.querySelectorAll(selectors.CLAUDE_RESPONSES),
            paragraphs: document.querySelectorAll(selectors.CLAUDE_PARAGRAPHS),
            lists: document.querySelectorAll(selectors.CLAUDE_LISTS || 'ol, ul'),
            writing: document.querySelectorAll(selectors.CLAUDE_WRITING),
            settings: document.querySelectorAll(selectors.PROJECT_SETTINGS)
        };

        // Filter responses - do not handle the chat input box or anything inside it
        elements.responses.forEach(el => {
            const isChatInput = el.hasAttribute('data-testid') && el.getAttribute('data-testid') === 'chat-input';
            const isInsideChatInput = el.closest('[data-testid="chat-input"]');
            if (!isChatInput && !isInsideChatInput) {
                this.makeRTL(el);
            }
        });
        
        // Filter paragraphs - do not handle elements related to the chat input box
        elements.paragraphs.forEach(el => {
            const isInsideChatInput = el.closest('[data-testid="chat-input"]');
            const containsChatInput = el.querySelector('[data-testid="chat-input"]');
            
            if (!isInsideChatInput && !containsChatInput) {
                this.makeRTL(el);
            }
        });
        
        // Filter lists - do not handle lists inside the chat input box
        elements.lists.forEach(el => {
            const isInsideChatInput = el.closest('[data-testid="chat-input"]');
            if (!isInsideChatInput) {
                this.makeRTL(el);
            }
        });
        
        // Filter settings - do not handle elements containing the chat input box
        elements.settings.forEach(el => {
            const containsChatInput = el.querySelector('[data-testid="chat-input"]');
            if (!containsChatInput) {
                this.makeRTL(el);
            }
        });
        
        // Chat input box - only if enabled
        elements.writing.forEach(element => {
            if (this.isInputBoxRTLEnabled && this.isExtensionEnabled) {
                this.makeRTL(element);
            } else {
                RTLResponderUtils.resetElementStyles(element);
            }
        });
    }
}

// Initialize the extension
function checkPageLoaded() {
    if (document.readyState === 'complete') {
        new RTLResponder();
    } else {
        setTimeout(checkPageLoaded, 100);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkPageLoaded);
} else {
    checkPageLoaded();
}
