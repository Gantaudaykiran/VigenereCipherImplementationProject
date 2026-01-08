document.getElementById("fileInput").addEventListener("change", function () {
    const reader = new FileReader();
    reader.onload = function () {
        document.getElementById("inputText").value = reader.result;
    };
    reader.readAsText(this.files[0]);
});

function cleanText(text) {
    return text.toUpperCase().replace(/[^A-Z]/g, "");
}

function generateKey(text, key) {
    let fullKey = "";
    for (let i = 0, j = 0; i < text.length; i++) {
        fullKey += key[j % key.length];
        j++;
    }
    return fullKey;
}

function vigenere(text, key, mode) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let t = text.charCodeAt(i) - 65;
        let k = key.charCodeAt(i) - 65;

        if (mode === "encrypt") {
            result += String.fromCharCode((t + k) % 26 + 65);
        } else {
            result += String.fromCharCode((t - k + 26) % 26 + 65);
        }
    }
    return result;
}

function processText(mode) {
    let text = cleanText(document.getElementById("inputText").value);
    let key = cleanText(document.getElementById("key").value);

    if (!key) {
        alert("Please enter a key");
        return;
    }

    let fullKey = generateKey(text, key);
    let output = vigenere(text, fullKey, mode);

    document.getElementById("outputText").value = output;
}

function downloadResult() {
    const text = document.getElementById("outputText").value;
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "vigenere_result.txt";
    link.click();
}
