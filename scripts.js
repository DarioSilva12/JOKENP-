
const resultado = document.querySelector('#resultado');
const pontohumano = document.querySelector('#pontuacao')
const pontuacaomachine =  document.querySelector('#pontuacao-computador')

let youscore = 0
let machinescore = 0



const playhuman = (humanChoice) => {

    playgame(humanChoice, playcomputer())
    
}


const playcomputer = () => {
    const choices = ['paper', 'rock', 'scissors']
    const randomNumber  = Math.floor(Math.random() * 3)

    return choices[randomNumber];
}

const playgame = (human, machine) => {

    if (human === machine) {
       resultado.innerHTML = 'empate'
    }
    else if ( (human === 'paper' && machine === 'rock') 
        || (human === 'rock' && machine === 'scissors') 
        || ( human === 'scissors' && machine === 'paper')){

        youscore++
        pontohumano.innerHTML = youscore

        resultado.innerHTML = 'voce ganhou'


    }
  
     else {
        machinescore++

        pontuacaomachine.innerHTML = machinescore
       
         resultado.innerHTML = 'voce perdeu'
     }

}

























