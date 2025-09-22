document.addEventListener("DOMContentLoaded", function() {
    const audio = document.getElementById("bg-music");
    const musicButton = document.getElementById("toggle-music");
    const musicIcon = document.getElementById("music-icon");

    function playAudio() {
        audio.play().then(() => {
            console.log("Autoplay started!");
        }).catch(error => {
            console.log("Autoplay blocked. User interaction needed.");
        });
    }

    playAudio();

    musicButton.addEventListener("click", function() {
        if (audio.paused) {
            audio.play();
            musicIcon.src = "./pause.gif"; // Directly set the correct GIF
        } else {
            audio.pause();
            musicIcon.src = "./play.gif"; // Directly set the correct GIF
        }

        // Force image reload without breaking the URL
        musicIcon.onload = function() {
            musicIcon.style.display = "none";
            setTimeout(() => {
                musicIcon.style.display = "inline";
            }, 50); // Short delay to ensure refresh
        };
    });
});
