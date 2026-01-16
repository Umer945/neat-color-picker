
document.addEventListener('DOMContentLoaded', () => {
    const pickBtn = document.getElementById('pick-btn');
    const colorPreview = document.getElementById('color-preview');
    const colorNameEl = document.getElementById('color-name');
    const colorHexEl = document.getElementById('color-hex');
    const colorRgbEl = document.getElementById('color-rgb');
    const historyList = document.getElementById('history-list');
    const copyBtns = document.querySelectorAll('.copy-btn');

    // Load history on startup
    loadHistory();

    // Check if EyeDropper is supported
    if (!window.EyeDropper) {
        colorNameEl.textContent = "EyeDropper API not supported";
        pickBtn.disabled = true;
        pickBtn.title = "Your browser does not support the EyeDropper API";
        return;
    }

    pickBtn.addEventListener('click', async () => {
        const eyeDropper = new EyeDropper();

        try {
            // Close the popup logic is weird in Extensions because usually clicking outside closes it,
            // but opening eyeDropper might keep it 'active' or effectively close the UI part but keep the background running.
            // In Chrome extensions, opening EyeDropper usually works fine from popup.
            const result = await eyeDropper.open();
            const hex = result.sRGBHex;

            handleColorSelection(hex);

        } catch (e) {
            console.log('User canceled selection or error:', e);
        }
    });

    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                navigator.clipboard.writeText(targetEl.textContent).then(() => {
                    const originalTitle = btn.title;
                    // Visual feedback
                    btn.style.color = 'var(--accent-color)';
                    setTimeout(() => {
                        btn.style.color = '';
                    }, 1000);
                });
            }
        });
    });

    function handleColorSelection(hex) {
        const name = getColorName(hex);
        const rgb = hexToRgb(hex);
        const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

        updateDisplay(hex, rgbString, name);
        addToHistory({ hex, name, rgb: rgbString, timestamp: Date.now() });
    }

    function updateDisplay(hex, rgb, name) {
        colorPreview.style.backgroundColor = hex;
        colorNameEl.textContent = name;
        colorHexEl.textContent = hex.toUpperCase();
        colorRgbEl.textContent = rgb;
    }

    async function loadHistory() {
        chrome.storage.local.get(['colorHistory'], (result) => {
            const history = result.colorHistory || [];
            renderHistory(history);

            // If we have history, show the last picked color
            if (history.length > 0) {
                const lastColor = history[0];
                updateDisplay(lastColor.hex, lastColor.rgb, lastColor.name);
            }
        });
    }

    function addToHistory(colorObj) {
        chrome.storage.local.get(['colorHistory'], (result) => {
            let history = result.colorHistory || [];

            // Remove duplicates (optional, but nice) to avoid clutter, or just simple push
            // Let's filter out if the exact same hex was just added
            if (history.length > 0 && history[0].hex === colorObj.hex) {
                return;
            }

            // Add to front
            history.unshift(colorObj);

            // Keep only last 10
            if (history.length > 10) {
                history = history.slice(0, 10);
            }

            chrome.storage.local.set({ colorHistory: history }, () => {
                renderHistory(history);
            });
        });
    }

    function renderHistory(history) {
        historyList.innerHTML = '';

        if (history.length === 0) {
            historyList.innerHTML = '<div class="empty-state">No colors picked yet</div>';
            return;
        }

        history.forEach(item => {
            const el = createHistoryElement(item);
            historyList.appendChild(el);
        });
    }

    function createHistoryElement(item) {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div class="history-color" style="background-color: ${item.hex}"></div>
            <div class="history-details">
                <span class="history-hex">${item.hex.toUpperCase()}</span>
                <span class="history-name">${item.name}</span>
            </div>
        `;
        div.addEventListener('click', () => {
            updateDisplay(item.hex, item.rgb, item.name);
        });
        return div;
    }
});
