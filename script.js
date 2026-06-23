const text =
"Information Science Engineer | Future Software Developer";

let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter, 50);

}

}

typeWriter();