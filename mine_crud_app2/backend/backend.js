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
        text: "Hi I am bisrat and I am a full stack developer"
    },
    {
        id:2,
        text:"I am building full stack crud application"

    },
    {
        id:3,
        text:"Backend is easy!!!"

    }
];


app.get('/',(req,res) => {
    res.json({
        success:true,
        message: {
            header: "My full stack app",
            body:"GET ,POST,PUT,DELETE all working",
            footer:"check the buttons below"
        }
    })
})

app.get('/api/messages', (req,res) => {

    if(messages.length === 0){
        return res.json({
            success:false,
            error:"No messages yet.",
            message:[]
        })
    }

    res.json({
        success:true,
        message:messages
    });
});

app.get('/api/messages/:id',(req,res) => {
    const id = parseInt(req.params.id);

    const index = messages.findIndex(m => m.id === id);

    if(index === -1){
        return res.json({
            success:false,
            error:"Message not found"
        })
        
    }

    const foundMessage = messages[index];

    res.json({
        success:true,
        message:"Message found successfully",
        foundMessage: foundMessage.text,
        allMessages: messages
    });

});

app.post('/api/messages',(req,res) => {
    const {text} = req.body;

    if(!text){
        return res.json({
            success:false,
            error: "No message provided"
        })
    }

    const id = messages.length + 1;
    const newMessage = {
        id:id,
        text: text
    }

    messages.push(newMessage);

    res.json({
        success:true,
        message:"Message created successfully",
        newMessage: newMessage,
        allMessages: messages
    })

});

app.put('/api/messages/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const {text} = req.body;

    const index = messages.findIndex(m => m.id === id);
    if(index === -1){
        return res.json({
            success:false,
            error:"Message not Found"
        })
    }

    if(!text){
        res.json({
            success:false,
            error:"Message is required"
        })
    }

    messages[index].text = text ;

    res.json({
        success:true,
        message:"Message updated successfully",
        updatedMessage: messages[index],
        allMessages: messages
    });
});

app.delete('/api/messages/:id',(req,res) => {
    const id = parseInt(req.params.id);

    const index = messages.findIndex(m => m.id === id);

    if(index === -1){
        res.json({
            success:false,
            error:"Message not found"
        });
        return
    }

    const deletedMessage = messages[index];
    messages.splice(index,1);

    res.json({
        success:true,
        message: "Message deleted successfully",
        deletedMessage: deletedMessage,
        allMessages: messages
    });
});

app.listen(port, () => {
    console.log(`App is running on port http://localhost:${port}`);
    console.log('\n Current messages in the database');
    console.log(messages);
});

