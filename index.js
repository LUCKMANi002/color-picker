/* 
   .color input  
   .event listener or trigger
   .get the choosen color
   render

*/


const color = document.getElementById("color-el")
const box = document.getElementById("box")
     

color.addEventListener("input", function(){
    const chooce = color.value
    box.style.backgroundColor = chooce
})


 /*
let chooce = ""
color.addEventListener("input", function(){
   chooce =  color.value
    box.style.backgroundColor = chooce
    
})



const  tasks = ["ugali", "wali", "unga"]

tasks.map((task, index) => {
   console.log(task)
   console.log(index)
})


tasks.splice(1 , 0 )
console.log(tas
*/ 

