function backup(){

let dados=JSON.stringify(produtos);

let blob=new Blob([dados],{type:"application/json"});

let link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="backup_produtos.json";

link.click();

}