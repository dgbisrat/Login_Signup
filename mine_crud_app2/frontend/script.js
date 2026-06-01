async function homeMessage(){

    const resultElement = document.getElementById('home-result');
    

    try{
    const response = await fetch("http://localhost:3000/");
    const data = await response.json();
    console.log(data);
     resultElement.innerHTML = '⏳Loading message...';
    if(data.success){
       
        resultElement.innerHTML = `
        <div 
        style="border: 1px solid #ccc;padding:10px; border-radius:5px;
        "> 
            <h3>${data.message.header}</h3>
            <p>${data.message.body}</p>
            <p>${data.message.footer}</p>
        </div>
        `
    }
    } catch(err){
        resultElement.classList.add('error');
        resultElement.innerHTML = `Network error: ${err.message}`;
        console.error(err);
    }
}

async function getAllMessages(){
    const resultElement = document.getElementById('all-messages-result');
  

    try{

            resultElement.innerHTML = '⏳Loading messages...'
        const response = await fetch(`http://localhost:3000/api/messages`);
    const data = await response.json();
    console.log(data);


    if(data.success){

        const getMessages = data.message.map(msg => `
            <div>
                <span>${msg.id}</span>
                <span>${msg.text}</span>
            </div>
            `).join('');

        resultElement.innerHTML = getMessages;


    } else{
        resultElement.classList.add('error');
        resultElement.innerHTML = `${data.error}`
    }
    } catch(err){
        resultElement.classList.add('error');
        resultElement.innerHTML = `Please make sure backend is running and try again.`;
        console.error(resultElement);
    }

    
};

async function createMessage(){
    const text = document.getElementById('createInput').value;

    if(!text){
        alert('Please write a message.')
        return
    }

    const resultElement = document.getElementById('create-result');
    

    try{
    resultElement.innerHTML = '⏳Creating message...'

    const response = await fetch('http://localhost:3000/api/messages',{
        method: "POST",
        headers:{
            'Content-Type' :'application/json'
        },
        body: JSON.stringify({
            text: document.getElementById('createInput').value
        })
    });

    const data = await response.json();

    if(data.success){
        resultElement.classList.add('success');
       resultElement.innerHTML = `
       ${data.message}. Created Msg: "${data.newMessage.text}" (ID: ${data.newMessage.id})
       `;

       document.getElementById('createInput').value = '';
        refreshMessages();
    } else {
         resultElement.classList.add('error');
        resultElement.innerHTML = `
        ${data.error}`
    }
    } catch(err){
         resultElement.classList.add('error');
        resultElement.innerHTML = `Network error: ${err.message}`;
        console.error(err);
    }
    

    
}

async function updateMessage(){
    const resultElement = document.getElementById('update-result');

  

    let id = document.getElementById('updateId').value;
    let text = document.getElementById('textInput').value;

    if(!id  || !text){
        alert('Both fields are required');
        return;
    }

    if(isNaN(id) || id <= 0){
        alert('Please enter a valid positive ID number');
    }

    try{

    resultElement.innerHTML = '⏳Updating message...';

    const response = await fetch(`http://localhost:3000/api/messages/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            id: id,
            text: text
        })
    });

    const data = await response.json();
    console.log(data);

    if(data.success){
        
        resultElement.classList.add('success');
        const messageHTML = `
        ${data.message}. "${data.updatedMessage.text}". (ID: ${data.updatedMessage.id});
        `;
        resultElement.innerHTML = messageHTML;

        document.getElementById('updateId').value = '';
        document.getElementById('textInput').value = '';
        refreshMessages();
        
    } else {
         resultElement.classList.add('error');
        resultElement.innerHTML = `
        ${data.error}
        `
    }
    } catch(err){
        resultElement.classList.remove('success');
        resultElement.classList.add('error');
        console.error(err);
    }
}


async function deleteMessage(){
    let id = document.getElementById('deleteId').value;

    if(!id){
        alert("ID is required");
        return;
    }

    if(isNaN(id) || id <= 0){
        alert('Please enter a valid positive ID number');
        return;
    }

    const resultElement = document.getElementById('delete-result');
  
    try{
      resultElement.innerHTML = '⏳Deleting message...';      

    const response = await fetch(`http://localhost:3000/api/messages/${id}`,{
        method: "DELETE"
    });

    const data = await response.json();
    console.log(data);

    if(data.success){
        resultElement.classList.add('success');
        resultElement.innerHTML = `
        ${data.message}. DM: " ${data.deletedMessage.text}".  (ID: ${data.deletedMessage.id});
        `;
        document.getElementById('deleteId').value = '';
        refreshMessages();
    } else{
         resultElement.classList.add('error');
        resultElement.innerHTML =`
        ${data.error}
        `


    }

    } catch(err){
         resultElement.classList.add('error');
        resultElement.innerHTML = `Network error: ${err.message}`;
        console.error(err);
    }
}

async function refreshMessages(){
    const resultElement = document.getElementById('current-messages');
    resultElement.innerHTML = '⏳Refreshing messages...';

    try{
    const response = await fetch('http://localhost:3000/api/messages');

    const data = await response.json();
    console.log(data);

    if(data.success){
        resultElement.classList.add('success');
        const getMessages = data.message.map(msg => `
            <div>
                <span>${msg.id}</span>
                <span>${msg.text}</span>
            </div>
            `).join('');

        resultElement.innerHTML = getMessages;

    } else {
         resultElement.classList.add('error');
        resultElement.innerHTML = `
        ${data.error}`
    }
    } catch(err){
         resultElement.classList.add('error');
        resultElement.innerHTML = `Network error: ${err.message}`;
        console.error(err);
    }
}

refreshMessages();