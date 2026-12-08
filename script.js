const songs = [
    {
        title: "Song 1",
        file: "audio/song1.wav"
    },
    {
        title: "Song 2",
        file: "audio/song2.wav"
    },
    {
        title: "Song 3",
        file: "audio/song3.wav"
    }
];

const audio = document.getElementById("audio");
const songTitle = document.getElementById("songTitle");
const playButton = document.getElementById("playButton");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const volume = document.getElementById("volume");
const cover = document.getElementById("cover");

let currentSong = 0;

function loadSong(index) {
    audio.src = songs[index].file;
    songTitle.textContent = songs[index].title;
}

function playPause() {
    if (audio.paused) {
        audio.play().then(function () {
            playButton.textContent = "⏸";
            cover.classList.add("playing");
        }).catch(function () {
            alert("Impossible de lire le fichier audio.");
        });
    } else {
        audio.pause();
        playButton.textContent = "▶";
        cover.classList.remove("playing");
    }
}

function nextSong() {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play().then(function () {
        playButton.textContent = "⏸";
        cover.classList.add("playing");
    }).catch(function () {
        playButton.textContent = "▶";
        cover.classList.remove("playing");
    });
}

function previousSong() {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    audio.play().then(function () {
        playButton.textContent = "⏸";
        cover.classList.add("playing");
    }).catch(function () {
        playButton.textContent = "▶";
        cover.classList.remove("playing");
    });
}

playButton.addEventListener("click", playPause);
nextButton.addEventListener("click", nextSong);
previousButton.addEventListener("click", previousSong);

volume.addEventListener("input", function () {
    audio.volume = Number(volume.value);
});

audio.addEventListener("ended", nextSong);

audio.addEventListener("pause", function () {
    playButton.textContent = "▶";
    cover.classList.remove("playing");
});

audio.addEventListener("play", function () {
    playButton.textContent = "⏸";
    cover.classList.add("playing");
});

audio.volume = Number(volume.value);
loadSong(currentSong);
