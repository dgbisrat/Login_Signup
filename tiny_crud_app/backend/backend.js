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
    },
    {
        id:2,
        text:"Learning Crud operations is fun!"
    },{
        id:3,
        text:"Express makes backend development easy!"
    }
];

app.get('/api/messages',(req,res) => {
    res.json({
        success:true,
        messages:messages
    })
});

app.get('/api/messages/:id', (req,res) =>{
    const id = parseInt(req.params.id);
    const message = messages.find(m => m.id === id);

    if(message){
        res.json({
            success:true,
            message:message
        })
    } else{
        res.json({
            success:false,
            error:"Message not found"
        })
    }
});


app.post('/api/messages',(req,res) => {
    const {text} = req.body;

    if(!text){
        return res.json({
            success:false,
            error:"Text is required"
        })
    }

    const newMessage = {
        id: messages.length + 1,
        text: text
    };

    messages.push(newMessage);
    console.log("Created ",newMessage);

    res.json({
        success:true,
        message:"Message created successfully",
        newMessage: newMessage,
        allMessages: messages
    })
});


app.put('/api/messages/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const {text} = req.body;

    const index = messages.findIndex(m => m.id === id);

    if(index === -1){
        return res.json({
            success:false,
            error:"Message not found"
        })
    }

    if(!text){
        return  res.json({
            success:false,
            error:"New text is required"
        });
    }

    messages[index].text = text;
    console.log("Updated Id", id,"new text: ",text);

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
        return res.json({
            success:false,
            error:"Message not found"
        });
    };

    const deletedMessage = messages[index];
    messages.splice(index,1);
    console.log("Deleted Id:",id , " Text: ",deletedMessage.text);

    res.json({
        success:true,
        message:"Message deleted successfully",
        deletedMessage: deletedMessage,
        allMessages:messages
    })
 
}) ;

app.get('/',(req,res) => {
    res.json({
        header:"My full-stack CRUD App",
        message:"GET,POST,PUT,DELETE all working!!",
        footer:"Try all the buttons below"
    });
});

app.listen(port,() => {
    console.log("Server is running at http://localhost:"+port );
    console.log('\n Current messages in database:');
    console.log(messages);
})