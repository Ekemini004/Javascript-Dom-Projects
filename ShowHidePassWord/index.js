const input = document.querySelector('input');
const button = document.querySelector('button');

button.addEventListener('click', ()=>{
   
     if(input.type !== "text"){

        input.type = "text";
        button.textContent ="Hide";

    }else{
         input.type = "password";
         button.textContent ="Show";
    }

});

