let botaoMsg = document.querySelector('.botaoMsg')
let btMsg = document.querySelector('.btgMsg')
let msgDois = document.querySelector('.msgDois')


botaoMsg.onclick = function mostrarMsg(){
    let user = 'Rafael'
    alert(`seja bem vindo ${user}`)
}


let salario = 1500
let bonus = 200
let descInss = 30
let salarioFim = (salario + bonus) - descInss

btMsg.onclick = function(){
    alert(`o salario é R$:${salario} e o bonus é R$:${bonus}. Porém sera descontado R$:${descInss} do INSS. o salario a receber é R$:${salarioFim}`)
}


msgDois.onclick = function cadastro(){
   let nome = prompt("Digite o seu nome:")

   if(nome == null || nome == "" || nome.length <= 2 ){
        alert("o nome nao pode ser vazio, não pode ter menos que 2 caracteres")
        cadastro()
        return
   }
   alert(`Seja muito bem vindo(a) ${nome}`)
   
   

}