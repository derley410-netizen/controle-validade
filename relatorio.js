function exportar(){

let csv="Produto,Quantidade,Validade\n";

produtos.forEach(p=>{

csv+=`${p.nome},${p.quantidade},${p.validade}\n`;

});

let blob=new Blob([csv],{type:"text/csv"});

let link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="relatorio.csv";

link.click();

}