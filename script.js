function sendMessage() {
    let input = document.getElementById("userInput").value;
    document.getElementById("response").innerText =
        "You said: " + input;
}