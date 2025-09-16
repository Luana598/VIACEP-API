'use strict'

//event = referenia direta do eventListener
//target = o "alvo" mirado no elemento referenciado no evento do "addEventListener"
//value = recebe o valor inserido no target, no caso, o CEP inserido no input
//fetch = faz requisição para a url

async function pesquisarCep (cep){
    const url = `https://viacep.com.br/ws/${cep}/json/`
    const response = await fetch(url)
    const data = await response.json()
    return data
}

async function preencherCampos({target}){

   const infoCep = await pesquisarCep(target.value)
   console.log(infoCep)
   document.getElementById('endereco').value = infoCep.logradouro
   document.getElementById('bairro').value = infoCep.bairro
   document.getElementById('cidade').value = infoCep.localidade
   document.getElementById('estado').value = infoCep.uf
}

document.getElementById('cep')
        .addEventListener('focusout', preencherCampos)