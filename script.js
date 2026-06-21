const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

const translateBtn = document.getElementById("translateBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const voiceBtn = document.getElementById("voiceBtn");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");

const charCount = document.getElementById("charCount");
const loader = document.getElementById("loader");

let translatedText = "";

/* Character Counter */

inputText.addEventListener("input", () => {
    charCount.textContent =
        `${inputText.value.length} / 2000`;
});

/* Clear */

clearBtn.addEventListener("click", () => {

    inputText.value = "";
    outputText.value = "";

    translatedText = "";

    charCount.textContent = "0 / 2000";
});

/* Swap Languages */

swapBtn.addEventListener("click", () => {

    const temp = sourceLang.value;

    sourceLang.value = targetLang.value;
    targetLang.value = temp;

    const tempText = inputText.value;

    inputText.value = outputText.value;
    outputText.value = tempText;
});

/* Copy Translation */

copyBtn.addEventListener("click", async () => {

    if (!outputText.value.trim()) return;

    try {

        await navigator.clipboard.writeText(
            outputText.value
        );

        alert("✅ Copied Successfully!");

    } catch (err) {

        console.error(err);
    }
});

/* Speak Translation */

speakBtn.addEventListener("click", () => {

    const text = outputText.value.trim();

    if (!text) return;

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = targetLang.value;

    speech.rate = 1;

    window.speechSynthesis.speak(speech);
});

/* Voice Input */

voiceBtn.addEventListener("click", () => {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        alert(
            "Speech Recognition not supported in this browser"
        );

        return;
    }

    const recognition =
        new SpeechRecognition();

    recognition.lang =
        sourceLang.value || "en";

    recognition.start();

    voiceBtn.textContent =
        "🎙️ Listening...";

    recognition.onresult = (event) => {

        const transcript =
            event.results[0][0].transcript;

        inputText.value = transcript;

        charCount.textContent =
            `${transcript.length} / 2000`;

        voiceBtn.textContent =
            "🎤 Voice Input";
    };

    recognition.onerror = () => {

        voiceBtn.textContent =
            "🎤 Voice Input";
    };

    recognition.onend = () => {

        voiceBtn.textContent =
            "🎤 Voice Input";
    };
});

/* Translate */

translateBtn.addEventListener(
    "click",
    async () => {

        const text =
            inputText.value.trim();

        if (!text) {

            alert(
                "Please enter text first"
            );

            return;
        }

        loader.classList.remove(
            "hidden"
        );

        outputText.value =
            "Translating...";

        try {

            const response =
                await fetch(
                    "/translate",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            text,
                            sourceLang:
                                sourceLang.value,
                            targetLang:
                                targetLang.value,
                        }),
                    }
                );

            const data =
                await response.json();

            if (data.error) {

                outputText.value =
                    data.error;

                return;
            }

            translatedText =
                data.translated;

            outputText.value =
                translatedText;

        } catch (error) {

            console.error(error);

            outputText.value =
                "Translation failed";
        }

        finally {

            loader.classList.add(
                "hidden"
            );
        }
    }
);