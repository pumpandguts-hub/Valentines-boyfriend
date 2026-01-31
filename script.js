// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            displayCatHeart(); // Display the cat-heart.gif
        });
    } else if (option === 'no') {
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
        yesButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Create an audio element for the song
var laufeyAudio = new Audio('laufey.mp3');
laufeyAudio.loop = false; // Set true if you want it to repeat
laufeyAudio.volume = 0.4;  // Half volume

// Get the button
var playButton = document.getElementById('play-music');

// Toggle play/pause when button is clicked
playButton.addEventListener('click', function() {
    if (laufeyAudio.paused) {
        laufeyAudio.play();
        playButton.textContent = "⏸ Click me!";
    } else {
        laufeyAudio.pause();
        playButton.textContent = "▶ Click me!";
    }
});



// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#FADADD', '#FADADD', '#FADADD', '#FADADD', '#FADADD', '#FADADD', '#FADADD'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 10); // Flash colors for 2 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    var imageContainer = document.getElementById('image-container');

    var catImage = new Image();
    catImage.src = 'catcat.png';
    catImage.alt = 'Cat';

    catImage.onload = function() {
        catImage.style.width = "50%";
        catImage.style.height = "auto";
        imageContainer.appendChild(catImage);
    };
}

function displayCatHeart() {
    // Clear existing content in the image container
    var imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = '';

    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif';
    catHeartImage.alt = 'Cat Heart';

    catHeartImage.onload = function() {
        // Add the image to the container
        imageContainer.appendChild(catHeartImage);

        // Create a text element below the GIF
        var caption = document.createElement('p');
        caption.textContent = "I love you sweetheart"; // Replace with any text you want
        caption.style.marginTop = "25px"; // Add some space between GIF and text
        caption.style.fontFamily = "'Sacramento', cursive"; // Match your font style
        caption.style.fontSize = "64px"; // Adjust size as needed
        caption.style.color = "#fb607f"; // Match your button color or pick another
        caption.style.textAlign = "center";

        // Append the text below the image
        imageContainer.appendChild(caption);

        // Hide the options container
        document.getElementById('options').style.display = 'none';
    };
}

// Display the cat.gif initially
displayCat();
