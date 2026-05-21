const inputCep = document.querySelector("#CEP");
const btnBuscaCep = document.querySelector("#buscar-cep");
const resultado = document.querySelector(".resultado");

function getValueInput(){
    const cep = inputCep.value
    getCep(cep)
}

function renderizaData(data){
    const {city, address, district, state} = data
    resultado.innerHTML = `
    <p>Cidade: ${city} - ${state}</p>
    <p>Bairro: ${district}</p>
    <p>Rua: ${address}</p>
    `
}

async function getCep(cep) {
    const resposta = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`)
    const data = await resposta.json()

    renderizaData(data)
    

}

btnBuscaCep.addEventListener("click", getValueInput)



















