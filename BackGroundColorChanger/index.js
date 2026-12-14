const button = document.querySelector('button');
const BackGroundColor = document.querySelector('body');
const colorName = document.querySelector('h2');




button.addEventListener('click', () =>{

    let finalColor = changeColor();
    BackGroundColor.style.backgroundColor = finalColor
    colorName.innerText = finalColor;


});




function changeColor(){
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

     
    return `rgb(${red}, ${green}, ${blue})`;
}

