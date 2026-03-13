let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function dataParaDate(data){

let p=data.split("/");
return new Date(p[2],p[1]-1,p[0]);

}

function diasRestantes(data){

let hoje=new Date();

let v=dataParaDate(data);

let diff=v-hoje;

return Math.ceil(diff/(1000*60*60*24));

}

function salvar(){

let nome=document.getElementById("nome").value;

let quantidade=document.getElementById("quantidade").value;

let validade=document.getElementById("validade").value;

let indeterminado=document.getElementById("indeterminado").checked;

let produto={
id:Date.now(),
nome,
quantidade,
validade,
indeterminado
};

produtos.push(produto);

localStorage.setItem("produtos",JSON.stringify(produtos));

listar();

}

function listar(){

let lista=document.getElementById("lista");

let busca=document.getElementById("busca").value.toLowerCase();

lista.innerHTML="";

let vencendo=0;
let vencidos=0;

produtos.forEach(p=>{

if(!p.nome.toLowerCase().includes(busca)) return;

let classe="card";

let dias = p.indeterminado ? null : diasRestantes(p.validade);

if(dias!==null){

if(dias<=0){

classe+=" vencido";
vencidos++;

}

else if(dias<=10){

classe+=" vencendo";
vencendo++;

}

}

lista.innerHTML+=`

<div class="${classe}">

<b>${p.nome}</b><br>
Qtd: ${p.quantidade}<br>
Validade: ${p.indeterminado ? "Indeterminada" : p.validade}

</div>

`;

});

document.getElementById("total").innerText=produtos.length;
document.getElementById("vencendo").innerText=vencendo;
document.getElementById("vencidos").innerText=vencidos;

}

listar();