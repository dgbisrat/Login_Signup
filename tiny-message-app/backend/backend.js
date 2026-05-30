const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
// this app.use(express.static('public)) used to serve static files from the 'public' directory.the main use is to allow the frontend files (like HTML, CSS, and JavaScript) to be accessed by the browser when you run the backend server.
app.use((req,res,next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods','GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
})

app.get('/',(req,res) => {
    res.send("Hello World");
});

app.get('/api/messages',(req,res) => {
    res.json({
        message: "Hello from the backend!!!"
    });
});

app.get('/api/comments', (req,res) => {
    res.json({
        comments: "This is a comment from the backend!!!"
    })
})

app.listen(port, () => {
    console.log(`Backend is running on port http://localhost:${port}`);
})



