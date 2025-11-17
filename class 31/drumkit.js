let numberofButtons = document.querySelectorAll(".drum").length;

for(let i=0; i<numberofButtons; i++){
    document.querySelectorAll(".drum")[i].addEventListener("click", function () {
        //playaudio
        //show animation
    })
 
}

document.addEventListener("keypress", function (event){
    //play audio
    makesound(event.key);
    
    //show animation
    
});

function makesound(key){
    switch(key) {
        case "w":
            let tom1 = new Audio("./sound/tom-1.mp3")
            tom1.play()
        break;
        case "a":
            let  tom2= new Audio('./sound/tom-2.mp3')
            tom2.play()
        break;
        case "s":
            let tom3 = new Audio('./sound/tom-3.mp3')
            tom3.play()
        break;
        case "d":
            let tom4 = new Audio('./sound/tom-4.mp3')
            tom4.play()
        break;
        case "j":
            let kick = new Audio('./sound/kick-bass.mp3')
            kick.play()
        break;
        case "k":
            let snare = new Audio('./sound/snare.mp3')
            snare.play()
        break;
        case "l":
            let crash = new Audio('./sound/crash.mp3')
            crash.play()
        break;
        default:
            console.log("keypress" , key)
    }
}