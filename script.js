function tellJoke() {
    const jokeText = document.getElementById("joke");
    const emoji = document.getElementById("emoji");

    jokeText.innerText = "Thinking of a joke... 🤔";
    emoji.innerText = "🤔";

    fetch("https://v2.jokeapi.dev/joke/Any")
        .then(res => res.json())
        .then(data => {
            let joke = "";

            if (data.type === "single") {
                joke = data.joke;
                emoji.innerText = "😂";
            } else {
                joke = data.setup + " 😆 " + data.delivery;
                emoji.innerText = "🤣";
            }

            jokeText.innerText = joke;
        })
        .catch(() => {
            jokeText.innerText = "Oops! Joke machine broke 😢";
            emoji.innerText = "😢";
        });
}
