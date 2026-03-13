function abrirScanner(){

const scanner = new Html5Qrcode("reader");

scanner.start(
{ facingMode: "environment" },

{
fps:10,
qrbox:250
},

(code)=>{

document.getElementById("nome").value = code;

scanner.stop();

}

);

}