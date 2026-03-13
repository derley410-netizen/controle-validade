function verificarVencimentos(){

produtos.forEach(p=>{

if(p.indeterminado) return;

let dias = diasRestantes(p.validade);

if(dias===10){

alert("Produto vencendo em 10 dias: "+p.nome);

}

});

}

setInterval(verificarVencimentos,60000);