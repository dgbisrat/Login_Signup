const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

app.use((req,res,next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods','GET,POST,PUT,DELETE');
    res.header('Access-Control-Allow-Headers','Content-Type');
    next();
});

let messages = [
    {
        id:1,
        text:"Hello, World!",

    },{
        id:2,
        text:"Learning Crud operations is fun!"
    },{
        id:3,
        text:"Express makes backend development easy!"

    },{
        id:4,
        text:"I'm getting the hang of this!"
    }
]

app.get('/api/messages',(req,res) => {

    if(messages === -1){
        return res.json({
            success:false,
            error:"No messages yet"
        })
    }
    res.json({
        success: true,
        messages:messages
    });
    
});

app.post('/api/messages',(req,res) => {
    const {text} = req.body;
    const id = messages.length + 1;

    if(!text){
        return res.json({
            success:false,
            error:"Message is required!!"
        })
    }

    const newMessage = {
        id: id,
        text: text
    }

    messages.push(newMessage);

    res.json({
        success:true,
        message:"Message created successfully",
        newMessage: newMessage,
        allMessages: messages
    })


} );

app.put('/api/messages/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const {text} = req.body

    const index = messages.findIndex(m => m.id === id);

    if(index === -1){
        return res.json({
            success: false,
            error:"Message not found."
        })
    }

    messages[index].text = text;

    res.json({
        success:true,
        message:"message updated successfully",
        updatedMessage: text,
        allMessages: messages
    })
});

app.delete('/api/messages/:id',(req,res) => {
    const id = parseInt(req.params.id);
    
    const index = messages.findIndex(m => m.id === id);

    if(index === -1){
        res.json({
            success:false,
            error:"Message not found."
        });
    };

    const deletedMessage = messages[index];
    messages.splice(index,1);
    res.json({
        success: true,
        message:"Message deleted successfully",
        deletedMessage: deletedMessage,
        allMessages: messages
    });
});

app.get('/', (req,res) => {
    res.json({
        header:"My full-stack app",
        body:"GET,POST,PUT,DELETE all working",
        footer:"Try all the buttons below"
    })
});




app.listen(port , () => {
    console.log(`Server is running on port http://localhost:${port}`);
    console.log('\n Current messages in database');
    console.log(messages);
});