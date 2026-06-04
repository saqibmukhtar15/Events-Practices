const button = document.getElementById('myBtn');
const message = document.getElementById('message');

button.addEventListener('click', function() {
    message.textContent = 'Button was clicked! 🎉';
});


const form = document.getElementById('myForm');
const usernameInput = document.getElementById('username');
const welcomeMessage = document.getElementById('welcome');


form.addEventListener('submit', function(event) {
   
    event.preventDefault();

   
    const name = usernameInput.value;

   
    welcomeMessage.textContent = `Hello, ${name}! Your form submitted successfully.`;
});