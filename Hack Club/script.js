let coins =0;

const scoreDisplay = document.getElementById("score");
const clickButton = document.getElementById("click-btn");

clickButton.addEventListener("click", function () {

    coins = coins + 1;
    scoreDisplay.textContent = coins;

});