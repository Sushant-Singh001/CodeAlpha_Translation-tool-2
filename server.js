const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/translate", async (req, res) => {

    const {
        text,
        sourceLang,
        targetLang
    } = req.body;

    if (!text) {

        return res.status(400).json({
            error: "Text is required"
        });
    }

    try {

        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`;

        const response =
            await fetch(url);

        const data =
            await response.json();

        if (
            !data ||
            !data.responseData
        ) {

            return res.status(500).json({
                error:
                    "Translation service unavailable"
            });
        }

        res.json({
            translated:
                data.responseData.translatedText
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error:
                "Translation failed. Please try again."
        });
    }
});

const PORT =
    process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(
        `✅ Server running at http://localhost:${PORT}`
    );
});