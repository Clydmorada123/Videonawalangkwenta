const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const player = document.getElementById("videoPlayer");

let currentVideo = 1;

startBtn.addEventListener("click", () => {

    startScreen.classList.add("hideScreen");

    setTimeout(() => {

        startScreen.style.display = "none";

        player.style.display = "block";

        setTimeout(() => {
            player.classList.add("showVideo");
        }, 100);

        player.play();

    }, 1000);

});

player.addEventListener("ended", () => {

    if(currentVideo === 1){

        player.classList.remove("showVideo");

        setTimeout(() => {

            player.src = "Video2.mp4";
            player.play();

            setTimeout(() => {
                player.classList.add("showVideo");
            }, 100);

        }, 800);

        currentVideo = 2;
    }

});