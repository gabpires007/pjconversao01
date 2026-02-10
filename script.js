

// === Atualiza automaticamente a cotação do dólar ===
let dolar = 0

async function atualizarCotacao() {
    try {
        let resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL")
        let dados = await resposta.json()
        dolar = parseFloat(dados.USDBRL.bid)
        console.log("💵 Cotação atualizada: 1 USD = R$ " + dolar.toFixed(2))
    } catch (erro) {
        console.log("⚠️ Erro ao buscar cotação, usando valor fixo de R$5.39")
        dolar = 5.39
    }
}

// Chama a função logo ao iniciar
atualizarCotacao()

// Atualiza automaticamente a cada 30 minutos (opcional)
setInterval(atualizarCotacao, 30 * 60 * 1000)


let usdInput = document.querySelector("#usd")
let brlInput = document.querySelector("#brl")

usdInput.addEventListener("keyup", () =>{
    convert("usd-to-brl")

})

brlInput.addEventListener("keyup", () =>{            
    convert("brl-to-usd")     
    
})


usdInput.value = "1000,00"
convert("usd-to-brl")

function formatCurrency(value){
    let fixedValue = fixValue(value)                    // ajustar o valor... vai mudar o valor que tem vigurla para o valor quem ponto.
    let options = {
        useGrouping: false,                             // para NÃO usar ponto ex: 1.000, não vai ter esse ponto.
        minimumFractionDigits: 2                       // para usar somente 2 digitos depois do ponto. ex: 1000.00
    }
    
    let formatter = new Intl.NumberFormat("pt-BR", options)
    return formatter.format(fixedValue)


}

function fixValue(value){
    let fixedValue = value.replace("," , ".")          // troca a virgula pelo ponto, pois em usd usa-se "."
    let floatValue = parseFloat(fixedValue)            // transforma o valor string em numero.
    if(floatValue == NaN){                            //verifica se o usuario digitou um numero ou não.
        floatValue = 0                                // se o usuario NÃO digitou um numero o valor retornado vai ser 0.
    }

    return floatValue                                 // se o usuario digitou um numero, vai retornar o valor que ele digitou,

}

function convert(type){
    if(type == "usd-to-brl"){
        let fixedValue = fixValue(usdInput.value)

        let result = fixedValue * dolar           // conversão para de dolar para o real
        result = result.toFixed(2)               // para ter somente 2 numeros decimais apos a virgula.

        brlInput.value = formatCurrency(result)  // exibir no campo do REAL o valor ja convertido e formatado.

    }
    if(type == "brl-to-usd"){
        let fixedValue = fixValue(brlInput.value)

        let result = fixedValue / dolar         // conversão para de real para o dolar
        result = result.toFixed(2)              // para ter somente 2 numeros decimais apos a virgula.

        usdInput.value = formatCurrency(result) // exibir no campo do DOLAR o valor ja convertido e formatado.


    }

}





































































































/*
function avisar(){
    alert("Opa, disparei papai!")
}

let botao = document.querySelector("#botao")

botao.addEventListener("click", avisar)
/*














/*
//Tipos de variaveis
let idade = 90 // tipo number
let nome = "Gabriel" // tipo string
let logado = true // tipo boolean

//array e objetos
let ingredientes = ["farinha", "agua", "sal", "corante"]  //array
console.log(ingredientes)
let personagem = { //objetos
    nome: "Gabriel",
    nivel: 10,
    forca:900,
    magia: 300,
    vida: 1100,
    mana: 300
}

console.log(personagem.nome)

//FUNÇÃO
function somar(a, b){
    let resultado = a + b
    return resultado
}

let somar2 = (a, b) => { //ARROW FUNCTION
    let resultado = a + b
    return resultado

}

let x = somar(15, 5)
let y = somar2(10, 4) // ARROW FUNCTION
console.log(x)
console.log(y) // ARROW FUNCTION


// CONDIÇÃO (IF E ELSE)

if (idade >= 18){
    console.log("Voce é maior de idade")
} else {
    console.log("Voce é menor de idade")
}


// for

let lista = [farinha, fermento, ovo, corante]

for (let item of lista){
    console.log("- " + item) //concatenação

}
*/