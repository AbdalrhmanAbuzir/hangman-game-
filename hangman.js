// letters 
let letters= "abcdefghijklmnopqrstuvwxyz";

// get array from the letters 
let lettersArray = Array.from(letters);

//select letter container
let lettersContainer= document.querySelector(".letters");

//generate letters 
lettersArray.forEach(letter => {
    //create span
    let span =document.createElement("span");

    //create letter text node
    let theletter = document.createTextNode(letter);

    //append the letter to the span
    span.append(theletter);

    //add class on span
    span.className=("letter-box");

    // appen the span to the letter container
    lettersContainer.append(span);
});

// object of words + categories
const words = {
    programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
    people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
    countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
} 
//get all property from the object
let allkeys = Object.keys(words);
//Random number depend on keys length
let randomPropNumber = Math.floor(Math.random() * allkeys.length);
// get random property (category)
let randomPropName = allkeys[randomPropNumber];
// get category words
let randomPropValue = words[randomPropName];
// random number depend on w1ords
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
// get the word 
let randomValueValue = randomPropValue[randomValueNumber];
// set category info
document.querySelector(".game-info .category span").innerHTML = randomPropName;
// select letters guess element
let letterGuessContainer = document.querySelector(".letters-guess");
// conver chosen word to array 
let letterAndSpace = Array.from(randomValueValue);

// crate spans depend on letterAndSpace
letterAndSpace.forEach(letter =>{
    // create span 
    let emptySpan=document.createElement("span");
    if(letter=== ' '){
        // get space letter
        emptySpan.className="with-space";
    }
    // append empty span to container
    letterGuessContainer.append(emptySpan);
});

// select guess spans 
let guessSpans = document.querySelectorAll(".letters-guess span");

// set wrong attempts 
let wrongAttempts =0;

// select the draw element
let theDraw = document.querySelector(".Hangman-draw");

document.addEventListener("click",(e) =>{
    
    //set the chose suatus
    let theStatus = false;

    if(e.target.className==="letter-box"){
        // add calss clicked
        e.target.classList.add("clicked");
    
        // get Clicked Letter
        let theClickedLitter=e.target.innerHTML;
        
        letterAndSpace.forEach((wordLetter,wordIndex) =>{
            // check if cliked letter equal to wordLetter
            if(theClickedLitter==wordLetter){
                // set the status true
                theStatus=true;

                guessSpans.forEach((span, spanIndex) => {
                    
                    if(wordIndex==spanIndex){
                        span.innerHTML=wordLetter;
                    }

                })
                
            }
        })
        // out side the loop
        // if letter is wrong
        if(theStatus != true){
            wrongAttempts++;
            document.querySelector(".Hangman-draw").classList.add(`wrong-${wrongAttempts}`);
            
            if(wrongAttempts==8){
                endGame();
                lettersContainer.classList.add("finished")
            }
        }
    }
})

function endGame(){
    // Create Popup Div
    let div = document.createElement("div");

  // Create Text
    let divText = document.createTextNode(`Game Over, The Word Is ${randomValueValue}`);

  // Append Text To Div
    div.appendChild(divText);

  // Add Class On Div
    div.className = 'popup';

    // Append To The Body
    document.body.appendChild(div);
}