let btn = document.querySelector('button')

btn.addEventListener('click',()=>{
    console.log('btn clicked');
})

function colors(){
    let red = Math.floor(Math.random()*255)+1
    let green = Math.floor(Math.random()*255)+1
    let blue = Math.floor(Math.random()*255)+1

    console.log(red,green,blue)
    let clr = `rgb(${red},${green},${blue})`
    console.log(clr);


}