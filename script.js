
/* =================================
   LINGUA TRANSLATOR
   Live Translation Engine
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

const languageCodes = {
    bn: "bn-IN",
    en: "en-GB",
    ur: "ur-PK",
    hi: "hi-IN",
    de: "de-DE",
    ja: "ja-JA",
    gsw: "de-CH",
    sa: null,
    ar: "ar-SA",
    nb: "no-NO"
};

let status = document.getElementById("app-status");

if (!status) {
    status = document.createElement("p");
    status.id = "app-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    document.querySelector(".translator").appendChild(status);
}

status.style.textAlign = "center";
status.style.marginTop = "12px";
status.style.color = "#5366e8";

function showStatus(message) {
    status.textContent = message;
}

// TRANSLATION ENGINE

async function translateText() {

    const text = sourceText.value.trim();

    const source = languageCodes[sourceLanguage.value];
    const target = languageCodes[targetLanguage.value];

    if (!text) {
        showStatus("Please enter some text.");
        return;
    }

    if (sourceLanguage.value === targetLanguage.value) {
        showStatus("Select two different languages.");
        return;
    }

    if (!source || !target) {
        showStatus("This language is not supported by the current engine.");
        return;
    }

    if (new TextEncoder().encode(text).length > 500) {
        showStatus("Text exceeds the 500-byte request limit. Please shorten it.");
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Translating...";

    showStatus("Translating your text...");

    try {

        const params = new URLSearchParams({
            q: text,
            langpair: source + "|" + target,
            mt: "1"
        });

        const response = await fetch(
            "https://api.mymemory.translated.net/get?" + params
        );

        if (!response.ok) {
            throw new Error("Translation service unavailable.");
        }

        const data = await response.json();

        if (data.responseStatus !== 200 ||
            !data.responseData?.translatedText) {
            throw new Error(
                data.responseDetails || "Translation failed."
            );
        }

        translationOutput.value =
            data.responseData.translatedText;

        pronunciationOutput.textContent =
            "Roman pronunciation will be added next.";

        showStatus("Translation completed successfully!");

    } catch (error) {

        console.error(error);
        showStatus("Translation failed. Please try again.");

    } finally {

        translateButton.disabled = false;
        translateButton.textContent = "Translate";

    }
}

translateButton.addEventListener("click", translateText);

// SWAP

swapButton.addEventListener("click", () => {

    const oldLanguage = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = oldLanguage;

    const oldText = sourceText.value;

    sourceText.value = translationOutput.value;
    translationOutput.value = oldText;

    showStatus("Languages swapped.");
});

// CLEAR

clearButton.addEventListener("click", () => {

    sourceText.value = "";
    translationOutput.value = "";

    pronunciationOutput.textContent =
        "Pronunciation will appear here...";

    showStatus("Text cleared.");

});

// COPY

copyButton.addEventListener("click", async () => {

    const text = translationOutput.value.trim();

    if (!text) {
        showStatus("Nothing to copy.");
        return;
    }

    try {

        await navigator.clipboard.writeText(text);
        showStatus("Translation copied!");

    } catch (error) {

        translationOutput.select();

        const copied = document.execCommand("copy");

        showStatus(copied
            ? "Translation copied!"
            : "Please copy manually.");

    }
});
