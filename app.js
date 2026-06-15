const api='http://localhost:3000/apod';

//geração do site para essa api
const imagem=document.createElement("img");

const titulo=document.createElement("h1")



const div=document.createElement("div");
div.className="container";
document.body.appendChild(div);


const section=document.createElement("div");
section.className="section";
div.appendChild(section);

const containerimagem=document.createElement("div");
containerimagem.className="container-imagem";
section.appendChild(containerimagem);


const conteudo=document.createElement("div");
conteudo.className="conteudo";
section.appendChild(conteudo)
conteudo.appendChild(titulo)

const texto=document.createElement("p");
conteudo.appendChild(texto);



async function getData(){
    
    try{
        const response = await fetch(api);
        if(!response.ok){
            throw new Error(`response status: ${response.status}`);
        }
        const data = await response.json();
        
        imagem.src= data.url;
        
        titulo.textContent=data.title;
        texto.textContent=data.explanation;
        console.log(data)
   
    }catch (error) {
        console.error(error.message);
    }
    
    
}


getData()

containerimagem.appendChild(imagem);




