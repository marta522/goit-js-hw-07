'use strict';
const form = document.querySelector('.login-form');


form.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const password = formData.get('password');
    const email = formData.get('email');
    console.log(email.trim(), password.trim());

    if (email === '' && password === '')
        alert`All form fields must be filled in`;
    
    
    form.reset();
});
