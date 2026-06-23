let produtos=[];


let carrinho =
JSON.parse(localStorage.getItem("carrinho")) || [];





async function carregarProdutos(){


try{


const resposta =
await fetch("produtos.json");



produtos =
await resposta.json();



}

catch{


console.log("Erro carregando JSON");


}



renderizarProdutos(produtos);


atualizarContador();


}







function renderizarProdutos(lista){


const grid =
document.getElementById("product-grid");


grid.innerHTML="";




lista.forEach(produto=>{



let card =
document.createElement("div");



card.className=
"card bg-white rounded-3xl overflow-hidden";



card.innerHTML=`


<img src="${produto.imagem}"

class="w-full h-48 object-cover">



<div class="p-5">



<h3 class="text-xl font-bold">

${produto.nome}

</h3>



<p class="text-emerald-600">

${produto.categoria}

</p>



<p class="font-bold text-xl mt-2">

R$ ${produto.preco.toFixed(2)}

</p>



<button onclick="adicionarAoCarrinho(${produto.id})"

class="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl">


Adicionar


</button>


</div>



`;



grid.appendChild(card);



});



}










function filtrarProdutos(){



let texto =
document.getElementById("busca")
.value
.toLowerCase();



let categoria =
document.getElementById("categoria")
.value;



let filtrados =
produtos.filter(p=>{


return (

p.nome.toLowerCase().includes(texto)

&&

(categoria=="" || p.categoria==categoria)


);



});



renderizarProdutos(filtrados);



}










function adicionarAoCarrinho(id){


let produto =
produtos.find(p=>p.id===id);



carrinho.push(produto);



localStorage.setItem(

"carrinho",

JSON.stringify(carrinho)

);



atualizarContador();


}









function atualizarContador(){


document.getElementById("contador-carrinho")
.innerHTML =
carrinho.length;



}











function mostrarCarrinho(){


let modal =
document.getElementById("modal-carrinho");


let lista =
document.getElementById("carrinho-itens");


let total=0;


lista.innerHTML="";




carrinho.forEach((item,index)=>{



total+=item.preco;



lista.innerHTML+=`


<div class="flex justify-between border-b pb-3">


<div>


<b>
${item.nome}
</b>


<p>
R$ ${item.preco.toFixed(2)}
</p>


</div>



<button onclick="removerDoCarrinho(${index})"

class="text-red-500">


X

</button>



</div>



`;



});




document.getElementById("carrinho-total")
.innerHTML =
"R$ "+total.toFixed(2);



modal.classList.remove("hidden");



}









function removerDoCarrinho(index){


carrinho.splice(index,1);



localStorage.setItem(

"carrinho",

JSON.stringify(carrinho)

);



atualizarContador();


mostrarCarrinho();



}











function fecharCarrinho(){


document
.getElementById("modal-carrinho")
.classList.add("hidden");



}









function finalizarCompra(){



if(carrinho.length==0){

alert("Carrinho vazio");

return;

}




let total =
carrinho.reduce(

(a,b)=>a+b.preco,

0

);





let pedidos =
JSON.parse(
localStorage.getItem("pedidos")
)||[];





let pedido={


id:Date.now(),


data:new Date().toLocaleString(),


quantidade:carrinho.length,


produtos:carrinho.map(p=>({


nome:p.nome,


categoria:p.categoria,


preco:p.preco


})),


total:total


};





pedidos.push(pedido);





localStorage.setItem(

"pedidos",

JSON.stringify(pedidos)

);




alert(

"Compra realizada!\nTotal: R$ "

+total.toFixed(2)

);





carrinho=[];



localStorage.setItem(

"carrinho",

JSON.stringify(carrinho)

);



atualizarContador();



fecharCarrinho();



}









function alternarTema(){


document.body.classList.toggle("dark");



localStorage.setItem(

"dark",

document.body.classList.contains("dark")

);


}





if(localStorage.getItem("dark")=="true"){

document.body.classList.add("dark");

}





carregarProdutos();