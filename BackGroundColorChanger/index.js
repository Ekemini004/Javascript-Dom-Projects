const button = document.querySelector('button');
const BackGroundColor = document.querySelector('body');
const colorName = document.querySelector('h2');




button.addEventListener('click', () =>{

    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

    BackGroundColor.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    colorName.innerText = `#${red}, ${green}, ${blue}`;


});




