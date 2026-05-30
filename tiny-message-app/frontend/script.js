async function getMessage(){
            const response = await fetch('http://localhost:3000/api/messages');
            const data = await response.json();
            console.log(data);

            document.getElementById('result').textContent = data.message
        }

async function getComments(){
    const response = await fetch('http://localhost:3000/api/comments');
    const data = await response.json();
    document.getElementById('comments').textContent = data.comments
}