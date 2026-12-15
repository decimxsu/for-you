const letters = {
    "miss-you": {
        title: "",
        message:
            "If you’re missing me right now, take a deep breath and remember that distance doesn't change how close you are to my heart. You’re always on my mind, and I’m counting down the moments until I get to see you again. Until then, send me a quick text—I’d love to hear from you."
    },

    "bad-day": {
        title: "",
        message:
            "I’m so sorry today is treating you rough. One tough day doesn’t erase how strong you are or how much you’re doing. Be gentle with yourself today, take things one moment at a time, and remember I’m right here whenever you want to vent or just take a break."
    },

    "need-a-hug": {
        title: "",
        message:
            "Close your eyes for a second and imagine I’m wrapping my arms around you right now—holding you tight, letting you rest, and taking a little weight off your shoulders. You don’t have to say a word or explain anything today; just take this hug and know how much you’re cared for."
    },

    "cant-sleep": {
        title: "",
        message:
            "Take a deep breath and give yourself a quiet minute to cool off. You’re allowed to feel angry, and you don’t have to rush to be okay. Whenever you’re ready to talk—or just need space—I’m still in your corner, and you matter to me more than anything else."
    },

    "love-you": {
        title: "",
        message:
            "Take a deep breath and know that you are doing great, and you are so deeply loved. You don’t have to have it all figured out right now, and doubts don’t change how capable and enough you already are. Whenever your mind starts overthinking, just remember I’m right here with you, cheering you on."
    },

    "thinking-of-you": {
        title: "",
        message:
            "I wish I could be right there to give you a big hug. It’s okay to feel down today—you don’t have to pretend everything is fine. Be gentle with yourself, take things one moment at a time, and remember that you don’t have to carry it alone. I love you, and I’m always here for you."
    }
};

// fetching the letter name
const params = new URLSearchParams(window.location.search);
const letterId = params.get("letter");

const letter = letters[letterId];

if (letter) {
    document.getElementById("letter-title").innerHTML = letter.title;
    document.getElementById("letter-message").textContent = letter.message;
} else {
     document.getElementById("letter-title").textContent = "Letter not found.";
    document.getElementById("letter-message").textContent = "Hmm this letter doesn't seem to exist.";
}

const letterText = document.querySelector(".letter-text");
const gif = document.querySelector(".opening-gif");

setTimeout(() => {
    gif.src = "images/letter-final.png";
    letterText.classList.remove("hidden");
}, 1200);