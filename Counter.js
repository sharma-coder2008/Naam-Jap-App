let ctr = 0;

let name = document.getElementById("name");
let submitButton = document.getElementById("submit-button");
let countingSection = document.getElementById("counting-section");
let heading = document.getElementById("heading");
let startMsg = document.getElementById("start-msg");
let countButton = document.getElementById("count-button");
let counting = document.getElementById("counting");
let finalMsg = document.getElementById("final-msg");
let reset = document.getElementById("reset");

let endingSection = document.getElementById("closing-section");
let msg = document.getElementById("msg");
let emoji1 = document.getElementById("emoji1");
let emoji2 = document.getElementById("emoji2");
let emoji3 = document.getElementById("emoji3");
let emoji4 = document.getElementById("emoji4");
let emoji5 = document.getElementById("emoji5");
let moodReview = document.getElementById("mood-review");
let selectedEmoji = document.getElementById("selected-emoji");

function design(sectionId)
{
    sectionId.style.border = "4px solid black";
    sectionId.style.background = "linear-gradient(rgb(98, 220, 45), rgb(3, 150, 229))";
    sectionId.style.paddingTop = "35px";
    sectionId.style.paddingBottom = "35px";
    sectionId.style.paddingLeft = "20px";
    sectionId.style.paddingRight = "20px";
    sectionId.style.textAlign = "center";
    sectionId.style.marginTop = "40px";
}

function removeDesign(sectionId)
{
    sectionId.style.border = "";
    sectionId.style.background = "";
    sectionId.style.paddingTop = "";
    sectionId.style.paddingBottom = "";
    sectionId.style.paddingLeft = "";
    sectionId.style.paddingRight = "";
    sectionId.style.textAlign = "";
    sectionId.style.marginTop = "";
}

function removeEmoji()
{
    emoji1.innerText = "";
    emoji2.innerText = "";
    emoji3.innerText = "";
    emoji4.innerText = "";
    emoji5.innerText = "";
}

submitButton.addEventListener("click", function() {
    if(name.value == "")
    {
        alert("Enter Valid Name!!!!!");
    }
    else
    {
        heading.innerText = "Ok "+ name.value +" let's start naam jap!!!";
        startMsg.innerText = "Click on count button everytime you recite one name \n Note: Click the count button one last time after 108 is shown. Thank You";
        countButton.innerText = "Count";

        //Designing the box for counting
        design(countingSection);

        //Extra line for count button
        countButton.style.marginBottom = "15px";
    }
});

countButton.addEventListener("click",function() {
    if(ctr<108)
    {
        ctr++;
        counting.innerText = ctr;
    }
    else
    {
        //Texts to be displayed in counting sections
        finalMsg.innerText = "Congrats!!! Wooo Hooo You did it correctly, You accurately recited the holy name";
        reset.innerText = "Restart";

        //Texts to be displayed in footer section
        design(endingSection);
        
        msg.innerText = "How is your mood after being spiritual? Rate your Mood: \n Based on the emoji meter given below";
        emoji1.innerText = "😔";
        emoji2.innerText = "😞";
        emoji3.innerText = "🙂";
        emoji4.innerText = "😇";
        emoji5.innerText = "😊";
    }
});

emoji1.addEventListener("click", function() { 
    removeEmoji();
    selectedEmoji.innerText = "😔";
    moodReview.innerText  = "Ohh What Happened? I am sorry you didn't found it useful.";
});

emoji2.addEventListener("click", function() {
    removeEmoji();
    selectedEmoji.innerText = "😞";
    moodReview.innerText  = "Ohh What Happened? I am sorry you didn't found it useful.";
});

emoji3.addEventListener("click", function() { 
    removeEmoji();
    selectedEmoji.innerText = "🙂";
    moodReview.innerText  = "Ohh Okk Thanks for the rating.";
});

emoji4.addEventListener("click", function() { 
    removeEmoji();
    selectedEmoji.innerText = "😇";
    moodReview.innerText  = "Great!!! I am glad I am able to make your mood nice!";
});

emoji5.addEventListener("click", function() { 
    removeEmoji();
    selectedEmoji.innerText = "😊";
    moodReview.innerText  = "Great!!! I am glad I am able to make your mood nice!";
});

reset.addEventListener("click", function() {
    if(selectedEmoji.innerText == "")
    {
        alert("Select a valid rating first!!!");
    }
    else
    {
        ctr = 0;
        heading.innerText = "";
        startMsg.innerText = "";
        countButton.innerText = "";
        counting.innerText = "";
        reset.innerText = "";
        finalMsg.innerText = "";
        msg.innerText = "";
        selectedEmoji.innerText = "";
        moodReview.innerText  = "";
        removeEmoji();
        removeDesign(countingSection);
        removeDesign(endingSection);
    }
});
