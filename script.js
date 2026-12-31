
/* =================================
   LINGUA TRANSLATOR
   Main JavaScript
================================= */

const sourceLanguage = document.getElementById("source-language");
const targetLanguage = document.getElementById("target-language");
const sourceText = document.getElementById("source-text");
const translationOutput = document.getElementById("translation-output");
const pronunciationOutput = document.getElementById("pronunciation-output");

const swapButton = document.getElementById("swap-languages");
const clearButton = document.getElementById("clear-input");
const copyButton = document.getElementById("copy-translation");
const translateButton = document.getElementById("translate-button");

// Status message
const statusMessage = document.createElement("p");
statusMessage.id = "app-status";
statusMessage.setAttribute("role", "status");
statusMessage.setAttribute("aria-live", "polite");

statusMessage.style.marginTop = "12px";
statusMessage.style.textAlign = "center";
statusMessage.style.color = "#5366e8";
statusMessage.style.fontSize = "14px";

document.querySelector(".translator").appendChild(statusMessage);

function showStatus(message) {
    statusMessage.textContent = message;
}

// Swap Languages
swapButton.addEventListener("click", () => {
    const oldSource = sourceLanguage.value;
    const oldTarget = targetLanguage.value;

    sourceLanguage.value = oldTarget;
    targetLanguage.value = oldSource;

    const oldText = sourceText.value;
    sourceText.value = translationOutput.value;
    translationOutput.value = oldText;

    showStatus("Languages swapped.");
});

// Clear Text
clearButton.addEventListener("click", () => {
    sourceText.value = "";
    translationOutput.value = "";
    pronunciationOutput.textContent =
        "Pronunciation will appear here...";

    showStatus("Text cleared.");
    sourceText.focus();
});

// Copy Translation
copyButton.addEventListener("click", async () => {
    const text = translationOutput.value.trim();

    if (!text) {
        showStatus("Nothing to copy yet.");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showStatus("Translation copied!");
    } catch (error) {
        translationOutput.focus();
        translationOutput.select();

        const copied = document.execCommand("copy");

        showStatus(
            copied
                ? "Translation copied!"
                : "Please select and copy the text manually."
        );
    }
});

// Translate Button
// Translation engine will be connected separately.

translateButton.addEventListener("click", () => {
    const text = sourceText.value.trim();

    if (!text) {
        showStatus("Please enter some text first.");
        sourceText.focus();
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        showStatus("Choose two different languages.");
        return;
    }

    showStatus(
        "Translation engine is not connected yet."
    );
});
