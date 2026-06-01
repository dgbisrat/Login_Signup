async function getMessage(){
    const response = await fetch('http://localhost:3000/api/messages');
    const data = await response.json();
    console.log(data);

    document.getElementById('result').textContent = data.message;
}

async function homePage(){
    const response = await fetch('http://localhost:3000/');
    const data = await response.json();
    console.log(data);
    document.getElementById('homePageHeader').textContent = data.header;
    document.getElementById('homePageMessage').textContent = data.message;
    document.getElementById('homePageFooter').textContent = data.footer;
}


async function doPost(){
    const userMessage = document.getElementById('userInput').value;
    const response = await fetch('http://localhost:3000/api/messages',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify({
            message: userMessage
        })

    });

    const data = await response.json();
    console.log(data);
    document.getElementById('postResult').textContent = data.reply;

}