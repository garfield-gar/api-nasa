const express =require('express');
const cors=require('cors')
const app=express();

require('dotenv').config();

app.use(cors());

app.get('/apod',async(req, res)=>{
    try{
        const apiKey=process.env.API_KEY;
        const response= await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`
        );
        const data =await response.json();
        res.json(data);
    }catch(error){
        res.status(500).json({
            erro:'Falha ao buscar dados da NASA'
        });
    }
})
app.listen(3000,()=> {
    console.log("Servidor rodando em  http://localhost:3000 ")
});