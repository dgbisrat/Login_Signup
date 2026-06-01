async function getHomeInfo(){
    const response = await fetch('http://localhost:3000');
    const data = await response.json();

    document.getElementById('home-result').innerHTML = `
    <div>
        <strong>${data.header}</strong>
        <p>${data.body}</p>
        <p>${data.footer}</p>
    </div>
    `

}

async function getAllMessages(){
    const response = await fetch('http://localhost:3000/api/messages');
    const data = await response.json();

    if(data.success){
        const messagesHTML = data.messages.map(msg => `
            <div>
                <span>${msg.id}</span>
                <span>${msg.text}</span>
            </div>

            `).join('');

        document.getElementById('getMessages').innerHTML = messagesHTML || "No messages found"
        
    }

    console.log(data);

}

async function createMessage(){
    const text = document.getElementById('newText').value;

    if(!text){
        alert('Please enter a message');
        return;
    }

    const response = await fetch('http://localhost:3000/api/messages',{
        method:'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify({text:text})
    });

    const data = await response.json();
    console.log(data);

    if(data.success){
        document.getElementById('createResult').innerHTML = `
        ${data.message} Created: "${data.newMessage.text} " (ID: ${data.newMessage.id})
        `;
        /* document.getElementById('createResult').innerHTML = ''; */
        refreshMessageList();
        // getAllMessages();
    } else{
        document.getElementById('createResult').innerHTML = `${data.error}`
    }

}

async function updateMessage(){
    const id = document.getElementById('updateId').value;
    const text = document.getElementById('updateMessage').value;

    if(!id || !text){
        alert("Both fields are required")
    }

     const response = await fetch(`http://localhost:3000/api/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
    });
    

     const data = await response.json();
     console.log(data);

     if(data.success){
        document.getElementById('update-result').innerHTML = `
        ${data.message}. "${data.updatedMessage}"
        (ID: ${id})
        `
        refreshMessageList();
     }
}

async function deleteMessage(){
    const id = document.getElementById('deleteId').value;

    if(!id){
        alert("Delete ID is required");
    }

    const response = await fetch(`http://localhost:3000/api/messages/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();
    console.log(data);

    if(data.success){
        document.getElementById('delete-result').innerHTML = `
        ${data.message}, Deleted: ${data.deletedMessage.text}, (ID:${id});
        `;

    refreshMessageList();

    } else {
        document.getElementById('delete-result').innerHTML = `${data.error}`
    }
}

async function refreshMessageList(){
    const response = await fetch(`http://localhost:3000/api/messages`);

    const data = await response.json();

    if(data.success){
        const messagesHTML = data.messages.map(msg => `
        <div>
            <span>${msg.id}</span>
            <span>${msg.text}</span>
        </div>
            `).join('');

        document.getElementById('current-messages').innerHTML = messagesHTML || "No messages yet.";
    } else {
        document.getElementById('current-messages').innerHTML = `${data.error}`;
    }
}



refreshMessageList();