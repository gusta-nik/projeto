let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calculaMaiorMenor(atleta){
  let maiorNota = 0
  let menorNota = 0
  atleta.notas.map((nota)=>{
    if (nota > maiorNota){
      maiorNota = nota
    }
    if (nota < menorNota){
      menorNota = nota
    }
  })
  return {
    maiorNota,
    menorNota
  }
}

function calculoTotal(notas){
  let total = 0
  notas.map((nota)=>{
    total = total + nota
  })
  return total
}

function calculo (atletas){ 
  let resultado = []

  atletas.map((atleta)=>{
    const {maiorNota,menorNota} = calculaMaiorMenor(atleta)
    const notaTotal = calculoTotal(atleta.notas)
    const media = (notaTotal - (maiorNota + menorNota)) / atleta.notas.length
    resultado.push({
      ...atleta,
      media,
    })
  })
  return resultado
}

const mediacalculada = calculo(atletas)
mediacalculada.map((atleta)=>{
  console.log(`Atleta: ${atleta.nome}`)
  console.log(`Notas Obtidas: ${atleta.notas}`)
  console.log(`Média Válida: ${atleta.media}`)
  console.log("")
})