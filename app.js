const express = require("express");

const app = express();

app.use(express.static("imagens"));

const ofertas = require("./dados/ofertas.json");
const novos = require("./dados/novos.json");
const seminovos = require("./dados/seminovos.json");




app.get("/", (req,res)=>{

res.send(`

<h1>Projeto Concessionária Node.js</h1>

<p>
Sistema desenvolvido para apresentar ofertas,
veículos novos e seminovos utilizando Node.js,
Express e arquivos JSON.
</p>

<p>
Rotas disponíveis:
</p>

<ul>

<li>/quemsou</li>

<li>/ofertas</li>

<li>/novos</li>

<li>/seminovos</li>

</ul>

`);

});






app.get("/quemsou",(req,res)=>{

res.send(`

<h1>Quem sou</h1>

<p>

Nome: Matheus

</p>

<p>

Projeto desenvolvido utilizando
Node.js e Express.

</p>

<p>

Objetivo:
criar um sistema web capaz de exibir
informações sobre veículos através
de arquivos JSON.

</p>

`);

});




app.get("/ofertas",(req,res)=>{

let html="<h1>Veículos em Oferta</h1>";

ofertas.forEach(carro=>{

html += `

<hr>

<h2>${carro.modelo}</h2>

<p>Ano: ${carro.ano}</p>

<p>Preço: ${carro.preco}</p>

`;

});

res.send(html);

});




app.get("/novos",(req,res)=>{

let html="<h1>Veículos Zero KM</h1>";

novos.forEach(carro=>{

html += `

<hr>

<h2>${carro.modelo}</h2>

<p>${carro.description}</p>

<img
src="${carro.imagem}"
width="300">

`;

});

res.send(html);

});




app.get("/seminovos",(req,res)=>{

let html="<h1>Veículos Seminovos</h1>";

seminovos.forEach(carro=>{

html += `

<hr>

<h2>${carro.modelo}</h2>

<p>

Ponto positivo:
${carro.positivo}

</p>

<p>

Ponto negativo:
${carro.negativo}

</p>

`;

});

res.send(html);

});



app.listen(6200,()=>{

console.log("Servidor rodando");

console.log(
"http://localhost:6200"
);

});