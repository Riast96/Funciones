const blueBox = document.querySelector("#blueBox");
const redBox = document.querySelector("#redBox");
const greenBox = document.querySelector("#greenBox");
const yellowBox = document.querySelector("#yellowBox");

let estaPintadoBlue = false;
let estaPintadoRed = false;
let estaPintadoGreen = false;
let estaPintadoYellow = false;

function pintar(elemento, color = "black"){
    elemento.style.backgroundColor = color;
}

blueBox.addEventListener('click', function(){
    if(estaPintadoBlue == false){
        pintar(blueBox);
        estaPintadoBlue = true;
        console.log(estaPintadoBlue);
    } else if (estaPintadoBlue == true){
        pintar(blueBox, "blue")
        estaPintadoBlue = false;
        console.log(estaPintadoBlue);
    }
})

redBox.addEventListener('click', function(){
    if(estaPintadoRed == false){
        pintar(redBox);
        estaPintadoRed = true;
        console.log(estaPintadoRed);
    } else if (estaPintadoRed == true){
        pintar(redBox, "red")
        estaPintadoRed = false;
        console.log(estaPintadoRed);
    }
})

greenBox.addEventListener('click', function(){
    if(estaPintadoGreen == false){
        pintar(greenBox);
        estaPintadoGreen = true;
        console.log(estaPintadoGreen);
    } else if (estaPintadoGreen == true){
        pintar(greenBox, "green")
        estaPintadoGreen = false;
        console.log(estaPintadoGreen);
    }
})

yellowBox.addEventListener('click', function(){
    if(estaPintadoYellow == false){
        pintar(yellowBox);
        estaPintadoYellow = true;
        console.log(estaPintadoYellow);
    } else if (estaPintadoYellow == true){
        pintar(yellowBox, "yellow")
        estaPintadoYellow = false;
        console.log(estaPintadoYellow);
    }
})