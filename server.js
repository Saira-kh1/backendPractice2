import express from 'express' //modulejs(aysnchronous kam hota hai iss main)
import cors from "cors";


const app = express();
app.use(cors());


// middlewares 
app.use(express.static('dist')); //frontend
// app.get("/" , (req ,res)=>{
//     res.send("server is ready")
// })



//get a list of 5 jokes
app.get('/api/jokes' , (req , res ) =>{
    const jokes = [
        {
            id: 1 , 
            title: 'A jokes1',
            content : 'This is a jokes1'
        },
        {
            id: 2, 
            title: 'A jokes2',
            content : 'This is a jokes2'
        },
        {
            id: 3 , 
            title: 'A jokes3',
            content : 'This is a jokes3'
        },
        {
            id: 4 , 
            title: 'A jokes2',
            content : 'This is a jokes4'
        },
    ]
    res.send(jokes);
})


const port  = process.env.PORT|| 5000;


app.listen(port , () =>{
    console.log(`Server at http://localhost:${port}`);
})