

function roll() {
    var random1 = Math.random();
    random1 = random1 * 6;
    random1 = Math.floor(random1) + 1;

    var random2 = Math.random();
    random2 = random2 * 6;
    random2 = Math.floor(random2) + 1;

    document.getElementById("dice1").src = "dice" + random1 + ".png";
    document.getElementById("dice2").src = "dice" + random2 + ".png";

    if (random1 > random2) {
        document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
    } else if (random2 > random1) {
        document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
    } else {
        document.querySelector("h1").innerHTML = "Draw!";
    }

}