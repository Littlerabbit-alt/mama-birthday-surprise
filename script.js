// =====================================
// MAMA'S BIRTHDAY WEBSITE
// INTERACTIVE FEATURES
// =====================================


// =====================================
// PAGE NAVIGATION
// =====================================

function goToPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// THE TEN PERSONAL LETTERS
// Your original messages are preserved.
// =====================================

let letters = [
    {
        title: "01 · A Little Reminder",
        message: `Dear Mama,
I just wanted you to know that there will never be another woman like you to ever walk this planet. You're a once in a lifetime phenomenon.`
    },

    {
        title: "02 · My First Best Friend",
        message: `Dear Mama, did you know that you were my first best friend? We're literally best friends since birth! Love you bestie!`
    },

    {
        title: "03 · The Bookworm",
        message: `Dear Mama, I think my love for books is one of the greatest things I inherited from you, and I am eternally grateful for it. I cannot imagine a world without books. That's like a world without you!`
    },

    {
        title: "04 · The Comedian",
        message: `Dear Mama, ain't you a jolly madam? I love some of your little jokes in which your victim of the day doesn't realize that this play is about them. It's not your fault that they ask a lot of stupid questions.`
    },

    {
        title: "05 · The Voice",
        message: `Dear Mama, have I ever told you that you have the most beautiful voice any church choir has ever heard? When this world is nothing but dust and the pearly gates open, I picture you singing among them in joyful welcome.`
    },

    {
        title: "06 · My Superwoman",
        message: `Dear Mama, even the strongest in the history of television superheroes got nothing on you. Your strength and courage is what some soldiers could only dream of having when facing air strikes on an open battlefield.`
    },

    {
        title: "07 · Behind Every Sacrifice",
        message: `Dear Mama, what you have done for us can never be repaid in one lifetime. You deserve the universe, the galaxy and the galaxies beyond, and that would still never be enough to express my gratitude. Thank you Mama!`
    },

    {
        title: "08 · My Favourite Person",
        message: `Dear Mama, did I ever tell you that your my favourite person in this entire world? I think your presence is magic. I have siblings, cousins, my best friend (besides you), but you're still the only one I can truly count on.`
    },

    {
        title: "09 · A Wish for You",
        message: `Dear Mama, my only wish is for you to be as healthy and strong as a horse. And to remain in my life forever. I know that's impossible, and selfish of me when I know how a human life cycle works but I don't know what I would do without you Mama.`
    },

    {
        title: "10 · Just Because",
        message: `Dear Mama, everyday is YOUR DAY! You don't need a special occasion to be reminded about yourself and how your life in this world began. I may not express it much, but I wake up everyday being thankful that there Was and Is a Greater power, someone we call our Father, who spoke you into existence, so that you would one day bring love, care and joy into our lives and the lives of those you crossed paths with. Know that you are loved and appreciated everyday of your life.`
    }
];


// =====================================
// CREATE THE TEN ENVELOPES
// =====================================

let envelopeContainer =
    document.getElementById("envelope-container");

letters.forEach(function(letter, index) {

    let envelope = document.createElement("div");

    envelope.className = "envelope";

    envelope.innerHTML = `
        <h3>${letter.title}</h3>
        <p>Open me ♡</p>
    `;

    envelope.addEventListener("click", function() {
        openLetter(index);
    });

    envelopeContainer.appendChild(envelope);
});


// =====================================
// OPEN A LETTER
// =====================================

function openLetter(index) {

    let envelopeContainer =
        document.getElementById("envelope-container");

    let letterDisplay =
        document.getElementById("letter-display");

    let endingMessage =
        document.querySelector(".ending-message");

    document.getElementById("letter-title").textContent =
        letters[index].title;

    document.getElementById("letter-message").textContent =
        letters[index].message;

    envelopeContainer.classList.add("hidden");
    endingMessage.classList.add("hidden");

    letterDisplay.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// CLOSE THE LETTER
// =====================================

function closeLetter() {

    document.getElementById("letter-display")
        .classList.add("hidden");

    document.getElementById("envelope-container")
        .classList.remove("hidden");

    document.querySelector(".ending-message")
        .classList.remove("hidden");

    document.getElementById("envelope-container")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
}


// =====================================
// FINAL PAGE: TEMPORARY PLAY BUTTON
// =====================================

function playSurprise() {

    let record = document.querySelector(".record");

    let surprise =
        document.getElementById("birthday-surprise");

    let playerMessage =
        document.getElementById("player-message");

    let playButton =
        document.getElementById("play-button");

    // Spin the record
    record.classList.add("playing");

    // Change the temporary player message
    playerMessage.textContent =
        "Imagine my voice right here, wishing you the happiest birthday! ❤️";

    playButton.textContent = "HAPPY BIRTHDAY, MAMA!";

    // Reveal the birthday cake
    surprise.classList.remove("hidden");

    // Make the confetti appear
    createConfetti();

    // Bring the birthday surprise into view
    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// =====================================
// CONFETTI ANIMATION
// =====================================

function createConfetti() {

    let container =
        document.getElementById("confetti-container");

    container.innerHTML = "";

    let colours = [
        "#9b414b",
        "#c69b54",
        "#e4b9a0",
        "#73513d",
        "#d8bd83"
    ];

    for (let i = 0; i < 60; i++) {

        let piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colours[Math.floor(Math.random() * colours.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        container.appendChild(piece);
    }
}
