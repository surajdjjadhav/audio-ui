async function generateVoice() {

    const text = document.getElementById("textInput").value.trim();
    const loader = document.getElementById("loader");
    const errorBox = document.getElementById("errorBox");
    const player = document.getElementById("player");
    const audioBox = document.getElementById("audioBox");
    const button = document.getElementById("generateBtn");

    errorBox.textContent = "";

    if (!text) {
        errorBox.textContent = "Please enter Hindi text";
        return;
    }

    loader.style.display = "block";
    button.disabled = true;

    try {
        const res = await fetch("/api/clone", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({ text })
        });

        if (!res.ok)
            throw new Error("Server failed");

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        player.src = url;
        audioBox.style.display = "block";
        player.play();

    } catch (err) {
        errorBox.textContent = "Voice generation failed. Server may be sleeping.";
    }

    loader.style.display = "none";
    button.disabled = false;
}
