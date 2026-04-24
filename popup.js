document.addEventListener('DOMContentLoaded', function() {
    const extensionEnabledCheckbox = document.getElementById('extensionEnabled');
    const inputBoxRTLEnabledCheckbox = document.getElementById('inputBoxRTLEnabled');
    const versionDisplay = document.getElementById('versionDisplay');

    // Display version number from manifest
    const manifestData = chrome.runtime.getManifest();
    versionDisplay.textContent = `Version: ${manifestData.version}`;

    // Function to update the state of the RTL input option
    function updateOptionsState() {
        if (extensionEnabledCheckbox.checked) {
            inputBoxRTLEnabledCheckbox.disabled = false;
        } else {
            inputBoxRTLEnabledCheckbox.checked = false;
            inputBoxRTLEnabledCheckbox.disabled = true;
        }
    }

    // Load current settings
    chrome.storage.sync.get(
        ['extensionEnabled', 'inputBoxRTLEnabled'], 
        function(result) {
            // Set main toggles
            extensionEnabledCheckbox.checked = result.extensionEnabled !== false;
            inputBoxRTLEnabledCheckbox.checked = result.inputBoxRTLEnabled !== false;
            
            // Update options state based on extension toggle
            updateOptionsState();
        }
    );

    // Save settings when the extensionEnabled checkbox changes
    extensionEnabledCheckbox.addEventListener('change', function() {
        chrome.storage.sync.set({extensionEnabled: this.checked});
        updateOptionsState();
    });

    // Save settings when the inputBoxRTLEnabled checkbox changes
    inputBoxRTLEnabledCheckbox.addEventListener('change', function() {
        chrome.storage.sync.set({inputBoxRTLEnabled: this.checked});
    });
});
