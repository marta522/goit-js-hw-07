'use strict';
const form = document.querySelector('.login-form');


form.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const password = formData.get('password').trim();
    const email = formData.get('email').trim();
    console.log(email, password);

    if (email === '' || password === '')
        alert`All form fields must be filled in`;
    
    
    form.reset();
});
