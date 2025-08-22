const xPos=document.getElementById("x-num")
const yPos=document.getElementById("y-num")




window.addEventListener("mousemove", (e)=>{

    xPos.innerText=e.clientX
    yPos.innerText=e.clientY
 
})