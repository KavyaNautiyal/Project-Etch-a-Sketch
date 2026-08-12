const container = document.querySelector('.container')
const btn = document.querySelector('.btn')
function kabu(size){
    const total = size*size;
    const onegried = 100/size
    for(let i = 1;i<=total;i++){
    const box = document.createElement('div')
box.classList.add('smallbox')
box.style.width = `${onegried}%`
box.style.height = `${onegried}%`
container.appendChild(box)
box.addEventListener('mouseover',()=>{
    box.style.backgroundColor = "black"
})
}
}

kabu(16)

btn.addEventListener('click',()=>{
    container.innerHTML = ''
    const userinput = prompt("please enter a valid number")
    kabu(userinput)
})




