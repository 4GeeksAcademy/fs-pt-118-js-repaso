import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");
};


/*
1. if else y ternarias
2. forEach, filtter, map, algunos ejemplos
3. slice splice, concat 
4. query selector
5. event listener -> click, mouseOver, change
6. js estilos
7. `${}`
*/



//----------------------------------------------------------------------------------------------------------------------------------------------
// `${}` ---> `` --> comillas para escribir texto en js 
// a diferencia de '' "", permiten incrustar una version de texto de una variable js

//let age = 55

// console.log('la edad es ', age) // no hay concatenacion 
// console.log('la edad es ' + age) // convierte a texto age

// console.log(`la edad es ${age}`)

// console.log('letra')
// console.log(5)

/*
const examplePerson = {
  name: 'Pepe',
  age: 55,
  city: 'Sevilla'
}



// + --> cuando tengo que añadir algo al final y mas nada console.log('ciudad: ' + examplePerson.city)
console.log('Se llama ' + examplePerson.name + ' tiene ' + examplePerson.age + ' años y vive en ' + examplePerson.city)

console.log(`Se llama ${examplePerson.name}, tiene ${examplePerson.age} años y vive en ${examplePerson.city}.`)


const sayHi = (name) => {
 // return 'Hola ' + name
  return `Hola ${name}`
}

const personPresentation = ({name, age, city}) => {
  return `Se llama ${name}, tiene ${age} años y vive en ${city}.`
}

// console.log(examplePerson)
// console.log('sin desestructurar', examplePerson.name, examplePerson.age, examplePerson.city)
// const {name, age, city} = examplePerson
// console.log('desestructurado', name, age, city)


//desestructuracion, pueden ser de todas las llaves del objeto o solo de las que necesitamos
const {age, name} = examplePerson
console.log(age, name)
console.log(examplePerson)
//console.log('personPresentation', personPresentation(examplePerson))

//----------------------------------------------------------------------------------------------------------------------------------------------
*/
//----------------------------------------------------------------------------------------------------------------------------------------------

//condicionales --> siempre se van a resolver como booleano --> true/false
// if else y ternarias

//condicionales --> if, else if, else, ? :

//bloques de codigo  podemos usar tanto if, else if, else como ternarias 
/*
const exampleArrowFunction = () => {
  //bloque de codigo
}


function ExampleClassicFunction () {
  //bloque de codigo
}


if (5<6) {
  console.log('5 es menor que 6')
}

if (5>6) {
  console.log('5 es mayor que 6')
}

const person = {}

// if, else if, else --> NO se pueden almacenar en una variable

//tenarias, SI, porque retornan!

let age = person.age ? person.age : 55
console.log(age)
///si estoy en el retorno de una funcion, solo ternarias

// si estoy dentro de "html" solo ternarias

// si estoy asignando valor a innerText, innerHTML, etc, solo ternarias


function isOldEnoughToDrinkAdnDrive( age ) {
  let result = ''; //inicializamos como texto para evitar errors en concatenacion
  if (age >16) {
    result += 'puede manejar'
  } else {
    result += 'no puede manejar'
  }
  return age>20? result+=' y puede beber' : result+=' y NO puede beber' 
}

console.log(isOldEnoughToDrinkAdnDrive(25))

const numeroMayorQueCincoIf = (num) => {
  if (num>5) {
    return 'es mayor'
  }
  return 'es menor'
} // es mayor/es menor

const numeroMayorQueCincoTernaria = (num) => {
  return num>5 ? 'es mayor' : 'es menor'  // es mayor/es menor
}

// const numeroMayorQueCincoTernaria = (num) => num>5 ? 'es mayor' : 'es menor' // es mayor/es menor
// const numeroMayorQueCincoTernaria = (num) => num>5 --> true / false

//ternaria
//  3 > 4    ?  es mayor que 4 : es menor que 4
// condicion ? retorna si true : retorna si false

//----------------------------------------------------------------------------------------------------------------------------------------------
*/


// loops y funciones superiores


// const namesArr = ['pepe', 'maria', 'matia', 'barbara']

// //cuando queramos aplicar algo a todos los elementos (o casi todos) de un array u objeto

// console.log(namesArr.length) // cuenta desde el 1
// //el indice comienza en 0
// console.table(namesArr)
// for (let i = 0; i < namesArr.length; i++) {
//   console.log('indice -> ' + i)
//   console.log(`namesArr[${i}] --> ${namesArr[i]}`)
// }

// for (let i = namesArr.length - 1; i >= 0; i--) {
//   console.log('indice -> ' + i) // indice
//   console.log(`namesArr[${i}] --> ${namesArr[i]}`) // valor
// }

// for (let i = 0; i < 15; i++) {
//   console.log(i)
// }

// no esta optimizado, se demora mas que otros loops

//for of (for of itera por valores) y for in (itera por indices) 

// for (let el of namesArr) {
//   console.log('for of ---> ', el)
// }
// for (let i in namesArr) {
//   console.log('for in indice ---> ', i)
//   console.log('for in valor ---> ', namesArr[i])
// }

const numsArr = [5, 8, 4, 2, 4, 652, 879, 1, 87, 231, 87, 231, 8, 23, 68, 8974, 3521, 896, 1]

// for (let i in numsArr) {
//   if (i % 2 === 0) {
//     if (numsArr[i] % 2 === 0) {
//       console.log(`indice y valor par ---> indice -> ${i} valor ${numsArr[i]} `)
//     }
//     console.log('indice par --> ' + i)
//   }
//   if (numsArr[i] % 2 === 0) {
//     console.log('numero par encontrado ---> ' + numsArr[i])
//   }
// }

// for (let i in numsArr) {
//   if (i % 2 === 0) console.log('indice es par')
//   if (numsArr[i] % 2 === 0) console.log('valor es par')
//   if (i % 2 === 0 && numsArr[i] % 2 === 0) console.log('indice y valor son pares')
// }

// for (let num of numsArr) {
//   if (num % 2 === 0) {
//     console.log('numero par encontrado ---> ' + num)
//   }
// }


const unUsedValuesArr = ['pepe', 'maria']


const newValues = []
for (let el of unUsedValuesArr) {
  newValues.push(el + 'mod')
}


console.log(newValues)



// forEach
// forEach, al igual que el resto de Loops, NO DEVUELVE INFORMACION 
//si NO quiero almacenar en una variable, SOLO hacer un loop por el array
// pasar una funcion o ejecutar una funcion anonima

unUsedValuesArr.forEach((el, i) => {
  console.log('value --> ', el)
  console.log('indice ---> ', i)
  console.log(el + 'modEach')
})

unUsedValuesArr.forEach((el, i) => {
  console.log({
    name: el,
    mod: el + 'mod'
  })
})


const weirdArr = unUsedValuesArr.map((el, i) => {
  return {
    name: el,
    mod: el + 'mod'
  }
})
console.log('weirdArr', weirdArr)


const lastNameGiver = (fname) => {
  const fullName = fname + ' de Pepes'
  //enviamos a bd
  console.log(fullName + ' añadido a bd ' )
  return fullName
}
console.log(lastNameGiver) // llamo a la funcion
console.log(lastNameGiver('Matia')) // ejecuta la funcion

unUsedValuesArr.forEach(lastNameGiver) // cuando pasamos una funcion, NO EJECUTAMOS, SOLO LLAMAMOS

const updatedNames = unUsedValuesArr.map(lastNameGiver)
console.log(updatedNames)

// [1,2,3].map(el=> console.log(el+2))

//filter //optimizado para devolver en funcion a una condicion
console.log(numsArr)

const greaterThanFifty = numsArr.filter((el)=> {
  return el>50
})
console.log(greaterThanFifty)

const greaterThanFiftyAndLessThanHundredFifty = numsArr.filter((el)=> {
  return el>50 && el<150
})
console.log(greaterThanFiftyAndLessThanHundredFifty)

const articulos = [{title: "Pepe", description: "just pepe"},{title: "Pepe's dream", description: "a dream"}, {title: "Lola's dream", description: "a dream of Lola"}, {title: "Pepe's sleepwalk", description: "hit the dooor"}]

//solo articulos con titulo de pepe

const pepesArtOnTitle = articulos.filter(el=> el.title.toLowerCase() ==='pepe' )
const titleWithDream = articulos.filter(el=> el.title.includes('dream'))
console.log(pepesArtOnTitle)
console.log(titleWithDream)

//reduce // para devolver un solo elemento a partir de todos los elemnetos que conforman el array

//promedio
const promedio = numsArr.reduce((acc, val) => acc+val, 0) / numsArr.length
console.log(promedio.toFixed(2))
//fabunaci 
//[1,2,3] --> reduce hara --> 1+2+3 ---> resultado 6

const fabunacci = numsArr.reduce((acc, val) => acc+val, 0)
console.log(fabunacci)

const someWords = ['Hola', 'que', 'es', 'esto']
const joinedWords = someWords.reduce((acc, val) => acc + " " + val)
console.log(joinedWords)



//----------------------------------------------------------------------------------------------------------------------------------------------


// DOM --> Document Object Model


console.log(document)

//referenciar o llamar las etiquetas html a js
const myDiv = document.querySelector('#myDiv')
console.log(myDiv)
const singleLi = document.querySelector('.myLi')
console.log(singleLi)
const myLis = document.querySelectorAll('.myLi')
console.log(myLis)
const myLiNoClass = document.querySelectorAll('li')
console.log(myLiNoClass)

singleLi.innerText = 'He sido modificado' //estoy cambiando el texto que muestra la etiqueta
myLis[1].innerHTML = '<span class="fs-5">no reconozco esto de donde salio</span>' // estoy camiando el contenido HTML de la etiqueta

const card = `
<div class='card'> 
<div class='card-header'>
<p>El header de la card</p> 
</div> 
</div> 
`
myDiv.innerHTML = card


//crear elemento
const cardBody = document.createElement('div')
//le añadimos una class al elemento que creamos
cardBody.classList.add('card-body')
//le añadimos texto 
cardBody.innerText = 'se genero desde JS creando los elementos, no por innerHTML'
//se lo ponemos como hijo al .card
document.querySelector('.card').appendChild(cardBody)

//const articulos = [{title: "Pepe", description: "just pepe"},{title: "Pepe's dream", description: "a dream"}, {title: "Lola's dream", description: "a dream of Lola"}, {title: "Pepe's sleepwalk", description: "hit the dooor"}]


const ol = document.createElement('ol')

articulos.forEach(el=> {
  //creacion y asignacion de valores y clases a los elementos que voy a crear
  //creamos
  const newLi = document.createElement('li')
  const newCard = document.createElement('article')
  const newCardHeader = document.createElement('div')
  const newCardBody = document.createElement('div')
  const newCardText = document.createElement('p')

  //añadimos clases
  newCard.classList.add('card')
  newCardHeader.classList.add('card-header')
  newCardBody.classList.add('card-body')
  newCardText.classList.add('card-text')

  //incluimos texto/contenido
  newCardHeader.innerHTML = `<h2>${el.title}</h2>`
  newCardText.innerText = el.description


  // montar todos estos elementos
  newCardBody.appendChild(newCardText)
  newCard.appendChild(newCardHeader)
  newCard.appendChild(newCardBody)
  newLi.appendChild(newCard)
  ol.appendChild(newLi)
})
//despues que el OL tiene toda la informacion, lo montamos en el body del HTML (o donde se necesite)
document.body.appendChild(ol)

myDiv.classList.add('blue-text')
//NO USAR, EVITAR, STYLE ES LAVA!!!!
myDiv.style.color = 'red'; // tiene prioridad sobre las clases, solo es remplazado si la propiedad CSS en la clase tiene !important 

myDiv.classList.add('blue-text')