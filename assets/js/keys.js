let a = "pink";
let s = "orange";
let d = "lightblue";

let fondoDiv = document.querySelector('#key');

document.addEventListener('keydown', function (event) {
if (event.key === 'a') {
    fondoDiv.style.backgroundColor = a;
} else if (event.key === 's') {
    fondoDiv.style.backgroundColor = s;
} else if (event.key === 'd') {
    fondoDiv.style.backgroundColor = d;
} else if (event.key === 'q') {
    agregarDiv("q");
} else if (event.key === 'w') {
    agregarDiv("w");
} else if (event.key === 'e') {
    agregarDiv("e");
}
})

function agregarDiv(letra){
    contenedor = document.querySelector('body');
    nuevoDiv = document.createElement('div');
    nuevoDiv.style.width = "200px";
    nuevoDiv.style.height = "200px";
    nuevoDiv.style.border = "2px solid black"
    if(letra === 'q'){
        nuevoDiv.style.backgroundColor = "purple"
        // console.log(letra)
    } else if(letra === 'w'){
        nuevoDiv.style.backgroundColor = "gray"
        // console.log(letra)
    } else if(letra === 'e'){
        nuevoDiv.style.backgroundColor = "brown"
        // console.log(letra)
    };
    contenedor.appendChild(nuevoDiv);
}
