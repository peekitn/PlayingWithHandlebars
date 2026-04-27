// imports
const express = require("express");
//import do handlebars
const hbs = require("hbs");
const path = require("path");

// criar uma aplicação do Express
const app = express();

//para que o handlebars funcione
app.set("view engine", "hbs");

// dirname retorna para o diretório atual
app.set("views", path.join(__dirname, "/templates/views"));

// aqui serve para cadastrar partials
hbs.registerPartials(path.join(__dirname, "/templates/partials"));

// app.get(rota, callback) tem como propósito definir a rota. Lida com todas as solicitações GET
// serve para renderizar os arquivos também
// req é a solicitação http, res é a resposra desejada
app.get("/", (req, res) => {  
    res.render("index", {    
        title: "Home",    
        name: "Arash Arora",  
    });
});
app.get("/about", (req, res) => {  
    res.render("about", {    
        title: "About",    
        name: "Arash Arora",  
    });
});

// iniciando um servidor na porta 3000
app.listen(3000, () => {  
    console.log("Listening on port 3000");
});