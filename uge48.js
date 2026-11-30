
//elephant
let sounds = {
    click: "Sounds/elephant.mp3",
}
let elephant = document.getElementById("elephantPicture");

elephant.addEventListener('click', function () {
    play(sounds.click);
});


//Gorilla
let sounds1 = {
    click1: "Sounds/gorilla.mp3",
}

let gorilla = document.getElementById("gorillaPicture");

gorilla.addEventListener('mouseover', function () {
    play(sounds1.click1);
});


//Lion
let sounds2 = {
    click2: "Sounds/lion.mp3",
}

document.getElementById("lionButton").addEventListener("click", function () {
    play(sounds2.click2)
})


//Monkey
let sounds3 = {
    click3: "Sounds/monkey.mp3",
};

let monkey = document.getElementById("monkeyPicture");

document.addEventListener('keydown', function (event) {

    if (event.key === "m") {
        play(sounds3.click3);
    }
});


//Tiger
let sounds4 = {
    click4: "Sounds/tiger.mp3",
}
let tiger = document.getElementById("tigerPicture");

tiger.addEventListener('dblclick', function () {
    play(sounds4.click4);
});



//moving the safari man 
let safariMan = document.getElementById("safariMan");

// 1. position of the safari man
let x = 100;
let y = 100;

// 2. keyboard events on the whole page
document.addEventListener("keydown", function (event) {
    console.log(event.key);

    // 3., 4. and 5. what to do for each key
    if (event.key === "d" || event.key === "D") {
        x = x + 20;
    } else if (event.key === "a" || event.key === "A") {
        x = x - 20;
    } else if (event.key === "s" || event.key === "S") {
        y = y + 20;
    } else if (event.key === "w" || event.key === "W") {
        y = y - 20;
    } else if (event.key === "r" || event.key === "R") {
        x = 100;
        y = 100;
    }

    // move the safari man
    safariMan.style.left = x + "px";
    safariMan.style.top = y + "px";
});



// Find the buttons and status text in the HTML
let recordButton = document.getElementById("recordButton");
let stopButton = document.getElementById("stopButton");
let playButton = document.getElementById("playButton");
let recordingStatus = document.getElementById("recordingStatus");

// Create a variable to store the recording
let myRecording = [];

// Start recording when Record is clicked
recordButton.addEventListener("click", function() {
    startRecording();

    // Update the status text
    recordingStatus.textContent = "🔴 Recording...";
});

// Stop recording when Stop is clicked
stopButton.addEventListener("click", function() {
    myRecording = stopRecording();

    // Update the status text
    recordingStatus.textContent = "Recording stopped";
});

// Play recording when Play is clicked
playButton.addEventListener("click", function() {
    playRecording(myRecording);

    // Update the status text
    recordingStatus.textContent = "Playing recording...";
});