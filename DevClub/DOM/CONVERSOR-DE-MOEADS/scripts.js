const button = document.getElementById('convert-button')
const select = document.getElementById('currency-select')

const dolar = 5.68;
const euro = 6.06;
const bitcoin = 262.662;

const convertValues = () => {
    const inputReal = document.getElementById('input-real').value
    //coloca .value no fim pra pegar apenas o valor do input
    const realValueText = document.getElementById('real-value-text')
    const dolarValueText = document.getElementById('dolar-value-text')
    const euroValueText = document.getElementById('euro-value-text')
    const bitcoinValueText = document.getElementById('bitcoin-value-text')

    // jeito antiog que nao vem formatado o bagulho de moeda
    // dolarValueText.innerHTML = inputReal / dolar
    // realValueText.innerHTML = inputReal 

    realValueText.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(inputReal)

      
    if(select.value === "US$ Dólar americano"){
        dolarValueText.innerHTML = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
        }).format(inputReal / dolar)
    }

    if(select.value === "€ Euro"){

        euroValueText.innerHTML = new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'EUR'
        }).format(inputReal / euro)
    }
    
    if(select.value === "₿ Bitcoin"){

        bitcoinValueText.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BTC',
        minimumFractionDigits: 2,
        maximumFractionDigits: 8
        }).format(inputReal / bitcoin);
    }
}

const changeCurrency = () => {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.getElementById("currency-img")
    const dolarValueText = document.getElementById('dolar-value-text')
    const euroValueText = document.getElementById('euro-value-text')
    const bitcoinValueText = document.getElementById('bitcoin-value-text')

    if(select.value === '€ Euro'){
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/euro.png"
        dolarValueText.hidden = true
        bitcoinValueText.hidden = true
        euroValueText.hidden = false
    }

    if(select.value === 'US$ Dólar americano'){
        currencyName.innerHTML = "Dólar americano"
        currencyImg.src = "./assets/eua.png"
        dolarValueText.hidden = false
        bitcoinValueText.hidden = true
        euroValueText.hidden = true
    }
    
    if(select.value === '₿ Bitcoin'){
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"
        dolarValueText.hidden = true
        euroValueText.hidden = true
        bitcoinValueText.hidden = false
    }

    //chamar a funcoa q faz o calculo
    //pq quando chamar a mudanca de moedas, faça a conversao 
    //automaticamente
    convertValues()
}

button.addEventListener('click', convertValues)
select.addEventListener("change", changeCurrency)