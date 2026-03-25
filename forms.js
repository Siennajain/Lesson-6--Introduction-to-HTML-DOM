function validate(e) {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgBox = document.getElementById('message');

    let message = '';
    if (email === '') {
        message = 'Please enter email';
        msgBox.style.color = 'red'
    } else if (pass === '') {
        message = 'Please enter password';
        msgBox.style.color = 'red'
    } else if (age === '') {
        message = 'Please enter age';
        msgBox.style.color = 'red'
    } else {
        message = 'Successfully login completed';
        msgBox.style.color = 'green'
    }

    msgBox.innerHTML = message;
}

document.getElementById("loginForm").onsubmit = validate();

document.getElementById("email").oninput = () => validate({ preventDefault: () => { } });
document.getElementById("password").oninput = () => validate({ preventDefault: () => { } });
document.getElementById("age").oninput = () => validate({ preventDefault: () => { } });