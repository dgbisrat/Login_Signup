const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.json());

app.use((req,res,next) => {
    res.header("Access-Control-Allow-Origin",'*');
    res.header('Access-Control-Allow-Methods',"GET,POST,PUT,DELETE");
    res.header('Access-Control-Allow-Headers','Content-Type');
    next();
});


app.get('/',(req,res) => {
    res.json({
        header:"My Header",
        message:"Hello I am a full stack developer and this is my first full stack app.",
        footer:"My footer"
    })
});

app.post('/api/messages',(req,res) => {
    const userMessage = req.body.message;

    if(!userMessage){
        res.status(400).json({
            reply:"No message received. Please send a message in the request body."
        })
    }

    console.log('Received message from frontend');
    res.json({
        reply: `You said: ${userMessage}.Thanks for sending a message to the backend!`
    })
})

app.get('/api/messages',(req,res) => {
    res.json({
        message:"Hello From backend this is a message from the backend for the first time."
    })
})

app.listen(3000,() => {
    console.log('Server is running on port http://localhost:3000');
})