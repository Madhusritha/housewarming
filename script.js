const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const welcomeScreen =
    document.getElementById("welcomeScreen");

const celebrationScreen =
    document.getElementById("celebrationScreen");


/* ==========================
   YES BUTTON
========================== */

yesButton.addEventListener("click", function () {

    welcomeScreen.classList.add("hidden");

    celebrationScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================
   NO BUTTON
========================== */

function moveNoButton() {

    const maxX =
        window.innerWidth -
        noButton.offsetWidth -
        20;

    const maxY =
        window.innerHeight -
        noButton.offsetHeight -
        20;

    const x =
        Math.max(10, Math.random() * maxX);

    const y =
        Math.max(70, Math.random() * maxY);

    noButton.style.position = "fixed";

    noButton.style.left = x + "px";

    noButton.style.top = y + "px";
}


/* Computer */

noButton.addEventListener(
    "mouseover",
    moveNoButton
);


/* Mobile */

noButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);