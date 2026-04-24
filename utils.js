window.RTLResponderUtils = {
    containsRTLText(text) {
        return RTLResponderConstants.RTL_REGEX.test(text);
    },

    resetElementStyles(element) {
        element.style.direction = '';
        element.style.textAlign = '';
        element.style.paddingRight = '';
        
        const allLists = element.querySelectorAll('ol, ul');
        allLists.forEach(list => {
            list.style.direction = '';
            list.style.marginRight = '';
            list.style.paddingRight = '';
            
            const items = list.querySelectorAll('li');
            items.forEach(item => {
                item.style.listStylePosition = '';
                item.style.marginRight = '';
                item.style.paddingRight = '';
            });
        });

        // Reset code blocks as well
        const codeBlocks = element.querySelectorAll('pre, code, .code-block__code, .relative.group\\/copy');
        codeBlocks.forEach(block => {
            block.style.direction = '';
            block.style.textAlign = '';
        });
    },

    // Force LTR on code blocks inside an RTL element
    forceCodeBlocksLTR(element) {
        const codeBlocks = element.querySelectorAll('pre, code, .code-block__code, .relative.group\\/copy');
        codeBlocks.forEach(block => {
            block.style.direction = 'ltr';
            block.style.textAlign = 'left';
        });
    },

    applyRTLStyles(element) {
        element.style.direction = 'rtl';
        element.style.textAlign = 'right';
        
        // Check if this is the main chat input
        if (element.hasAttribute('data-testid') && element.getAttribute('data-testid') === 'chat-input') {
            element.style.paddingRight = '25px';
            return;
        }
        
        // Backward compatibility - if ProseMirror exists
        if (element.classList.contains('ProseMirror')) {
            element.style.paddingRight = '25px';
            return;
        }
        
        // Handle lists with new classes (list-decimal, list-disc)
        if (element.tagName === 'OL' || element.tagName === 'UL') {
            if (element.classList.contains('pl-7')) {
                element.style.paddingRight = '1.75rem';
                element.style.paddingLeft = '0';
            } else {
                element.style.paddingRight = '1em';
            }
            
            const items = element.querySelectorAll('li');
            items.forEach(item => {
                item.style.listStylePosition = 'inside';
                item.style.marginRight = '0';
                item.style.paddingRight = '0.25em';
            });
            return;
        }
        
        // Handle Claude's responses (old and new)
        if (element.classList.contains('font-claude-message') || 
            element.classList.contains('font-claude-response-body') ||
            element.classList.contains('whitespace-pre-wrap') ||
            element.classList.contains('standard-markdown')) {
            const allLists = element.querySelectorAll('ol, ul');
            allLists.forEach(list => {
                list.style.direction = 'rtl';
                list.style.marginRight = '0';
                
                if (list.classList.contains('pl-7')) {
                    list.style.paddingRight = '1.75rem';
                    list.style.paddingLeft = '0';
                } else {
                    list.style.paddingRight = '1em';
                }
                
                const items = list.querySelectorAll('li');
                items.forEach(item => {
                    item.style.listStylePosition = 'inside';
                    item.style.marginRight = '0';
                    item.style.paddingRight = '0.25em';
                });
            });

            // Force LTR on code blocks - so they don't inherit RTL from the parent
            this.forceCodeBlocksLTR(element);
        }
    }
};
