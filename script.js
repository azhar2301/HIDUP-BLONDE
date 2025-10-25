const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");
const myImage = document.getElementById("myImage");

const ryuMakan = "ryuMakan.jpg";
const ryuJempol = "ryuJempol.jpg";
const gusMiftah = "gusMiftah.jpg";

const sound = new Audio("hidupBlonde.mp3");
sound.volume = 1;


// myBox.addEventListener("click", event => {
//     myImage.src = gusMiftah;

//     myImage.style.transition = "none";
//     myImage.style.opacity = 0;

//     setTimeout(() => {
//         myImage.src = gusMiftah;        
//         myImage.style.transition = "opacity 2.5s ease";
//         myImage.style.opacity = 1;
//     }, 50);

//     setTimeout(() => {
//         sound.currentTime = 0;
//         sound.play();
//     }, 200);
// });

// myBox.addEventListener("mouseenter", event => {
//     myImage.src = ryuJempol;
// });

// myBox.addEventListener("mouseleave", event => {
//     myImage.src = ryuMakan;
// });

myButton.addEventListener("click", event => {
    myImage.style.transition = "none";
    myImage.style.opacity = 0;
    myButton.textContent = "✊✊✊";

    myBox.style.width = "750px";
    myImage.style.width = "750px";
    

    setTimeout(() => {
        myImage.src = gusMiftah;        
        myImage.style.transition = "opacity 2.5s ease";
        myImage.style.opacity = 1;
    }, 50);

    setTimeout(() => {
        sound.currentTime = 0;
        sound.play();
    }, 200);
});

myButton.addEventListener("mouseenter", event => {
    myImage.src = ryuJempol;
    myButton.textContent = "CAKEP👍"

    myBox.style.width = "400px";
    myImage.style.width = "400px";
});

myButton.addEventListener("mouseleave", event => {
    myImage.src = ryuMakan;
    myButton.textContent = "CAKEP👍"

    myBox.style.width = "400px";
    myImage.style.width = "400px";
});