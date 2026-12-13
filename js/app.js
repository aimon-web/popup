let popup = document.querySelector(`.popupcnt`)
let closePop = document.querySelector(`.Popbutton`)

function hidePop(){
    popup.style.display = `none`
}
closePop.addEventListener(`click`,hidePop)
