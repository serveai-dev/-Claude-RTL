// Create namespace
window.RTLResponderConstants = {
    // CSS Selectors
    SELECTORS: {
        CLAUDE_RESPONSES: '.font-claude-message, .font-claude-message.mx-auto.w-full.max-w-3xl, .font-claude-response-body, .standard-markdown',
        CLAUDE_PARAGRAPHS: '.whitespace-pre-wrap.break-words, .grid-cols-1.grid.gap-2\\.5, .standard-markdown.grid-cols-1.grid.gap-4',
        CLAUDE_LISTS: 'ol.list-decimal, ul.list-disc, .standard-markdown ol, .standard-markdown ul',
        CLAUDE_WRITING: '[data-testid="chat-input"]',  // Main chat input - updated for new UI
        PROJECT_SETTINGS: '.bg-bg-000.border'
    },

    // RTL Detection (Arabic only)
    RTL_REGEX: /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
};
