
function iniciarPrograma () {
let botonsote = document.getElementById("prueba")
botonsote.addEventListener("click", Botoncito)

let sectionsecundaria = document.getElementById("segundaseccion")
    sectionsecundaria.style.display = 'none'

function Botoncito () {
alert ('el programa ha funcionado correctamente')

 let sectionprimaria = document.getElementById("primerseccion")
    sectionprimaria.style.display = 'none'

let sectionsecundaria = document.getElementById("segundaseccion")
sectionsecundaria.style.display = 'block'

}
    

}
window.addEventListener("load", iniciarPrograma)