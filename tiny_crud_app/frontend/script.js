// ========== GET all messages ==========
async function getAllMessages() {
    const response = await fetch('http://localhost:3000/api/messages');
    const data = await response.json();
    
    if (data.success) {
        const messagesHtml = data.messages.map(msg => 
            `<div class="message-item">
                <div>
                    <span class="message-id">ID: ${msg.id}</span>
                    <span class="message-text">${msg.text}</span>
                </div>
             </div>`
        ).join('');
        
        document.getElementById('allMessages').innerHTML = messagesHtml || '<p>No messages yet</p>';
    } else {
        document.getElementById('allMessages').innerHTML = `<p>Error: ${data.error}</p>`;
    }
}

// ========== CREATE (POST) new message ==========
async function createMessage() {
    const text = document.getElementById('newMessageText').value;
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    const response = await fetch('http://localhost:3000/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
    });
    
    const data = await response.json();
    
    if (data.success) {
        document.getElementById('createResult').innerHTML = 
            `✅ ${data.message} Created: "${data.newMessage.text}" (ID: ${data.newMessage.id})`;
        document.getElementById('newMessageText').value = ''; // Clear input
        refreshMessageList();  // Update the list
        getAllMessages();      // Also update the all messages view
    } else {
        document.getElementById('createResult').innerHTML = `❌ Error: ${data.error}`;
    }
}

// ========== UPDATE (PUT) a message ==========
async function updateMessage() {
    const id = document.getElementById('updateId').value;
    const text = document.getElementById('updateText').value;
    
    if (!id || !text) {
        alert('Please enter both ID and new text');
        return;
    }
    
    const response = await fetch(`http://localhost:3000/api/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
    });
    
    const data = await response.json();
    
    if (data.success) {
        document.getElementById('updateResult').innerHTML = 
            `✅ ${data.message} "${data.updatedMessage.text}" (ID: ${id})`;
        document.getElementById('updateId').value = '';
        document.getElementById('updateText').value = '';
        refreshMessageList();
        getAllMessages();
    } else {
        document.getElementById('updateResult').innerHTML = `❌ Error: ${data.error}`;
    }
}

// ========== DELETE a message ==========
async function deleteMessage() {
    const id = document.getElementById('deleteId').value;
    
    if (!id) {
        alert('Please enter an ID to delete');
        return;
    }
    
    const response = await fetch(`http://localhost:3000/api/messages/${id}`, {
        method: 'DELETE'
    });
    
    const data = await response.json();
    
    if (data.success) {
        document.getElementById('deleteResult').innerHTML = 
            `✅ ${data.message} Deleted: "${data.deletedMessage.text}" (ID: ${id})`;
        document.getElementById('deleteId').value = '';
        refreshMessageList();
        getAllMessages();
    } else {
        document.getElementById('deleteResult').innerHTML = `❌ Error: ${data.error}`;
    }
}

// ========== GET home route ==========
async function getHome() {
    const response = await fetch('http://localhost:3000/');
    const data = await response.json();
    
    document.getElementById('homeResult').innerHTML = `
        <div class="message-item">
            <div>
                <strong>${data.header}</strong><br>
                ${data.message}<br>
                <em>${data.footer}</em>
            </div>
        </div>
    `;
}

// ========== Refresh the message list display ==========
async function refreshMessageList() {
    const response = await fetch('http://localhost:3000/api/messages');
    const data = await response.json();
    
    if (data.success) {
        const messagesHtml = data.messages.map(msg => 
            `<div class="message-item">
                <div>
                    <span class="message-id">ID: ${msg.id}</span>
                    <span class="message-text">${msg.text}</span>
                </div>
                <div class="button-group">
                    <button class="update-btn" onclick="quickUpdate(${msg.id}, '${msg.text}')">✏️</button>
                    <button class="delete-btn" onclick="quickDelete(${msg.id})">🗑️</button>
                </div>
             </div>`
        ).join('');
        
        document.getElementById('messageList').innerHTML = messagesHtml || '<p>No messages yet</p>';
    }
}

// ========== Helper: Quick update (fills the update form) ==========
function quickUpdate(id, currentText) {
    document.getElementById('updateId').value = id;
    document.getElementById('updateText').value = currentText;
    document.getElementById('updateId').scrollIntoView({ behavior: 'smooth' });
}

// ========== Helper: Quick delete with confirmation ==========
async function quickDelete(id) {
    if (confirm(`Delete message ID ${id}?`)) {
        document.getElementById('deleteId').value = id;
        await deleteMessage();
    }
}

// ========== Load messages when page opens ==========
refreshMessageList();