//APRENDENDO A PEGAR VALORES

// const element = document.querySelector('input')
// //console.log(element.attributes) ouuu
// console.log(element.value)
//console.log(element.src)

const element = document.querySelector('h1')
//element.innerText = "Hello World"
//esses dois só alteram o text
//element.textContent = "Hello World"
//o HTML permite adicionr um paragrafo por exemplo
element.innerHTML = "Hello World <i>my paragraph</i>"

////////////////////////////////

const element1 = document.querySelector('h1')
element1.style.color = 'red'
element1.style.backgroundColor = 'green'

////////////////////////////////

const element2 = document.querySelector('button')
// const myFunction = () => {
//     alert('Fui pressionado')
// }
//no html <button onclick="myFunction()"> ouuuu

element2.onclick = () => {
    alert('Fui pressionado')
}

////////////////////////////////

const element3 = document.querySelector('input')
element3.onkeypress = () => {
    console.log('pressionei uma tela')
}

////////////////////////////////
//consegue ver detalhadamente tecla por tecla q foi digitada
const element4 = document.querySelector('input')
element4.onkeypress = (event) => {
    console.log(event)
    console.log(event.target.value)
}

////////////////////////////////

//EVENTLISTENER

const input = document.querySelector('input')
const select = document.querySelector('select')
const button = document.querySelector('button')

input.addEventListener('focus', () => {
    console.log('Dei um foco')
})

select.addEventListener('change', () => {
    console.log(select.value)
})

const clickButton = () => {
    alert('Botão foi clicado')
}

button.addEventListener('click', clickButton) //criei a funcao cosnt clickButton







