require('dotenv').config();
const apiKey=process.env.API_KEY;


fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}`)
.then(response => response.json())
.then(data => {
    console.log("Título",data.title);
    console.log("Data",data.date);
    console.log("URL da imagem",data.url);

})
.catch(error=>{console.error("Error:",error );
});