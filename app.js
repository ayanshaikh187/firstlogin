
var emailInp = document.getElementById("email");
var passwordInp = document.getElementById("password");
var paraEmail = document.getElementById("email-para");
var paraPassword = document.getElementById("password-para");

var email = "ayanshaikh@gmail.com";
var password = "12345678";

function getValue() {
    paraEmail.innerText = "";
    paraPassword.innerText = "";
    emailInp.classList.remove("error");
    passwordInp.classList.remove("error");

    if (emailInp.value === email && passwordInp.value === password) {
        window.location.href = "https://ayanshaikh187.github.io/Gumroad/";
    }
    else {
        if (emailInp.value !== email) {
            paraEmail.innerText = "Invalid Email";
            emailInp.classList.add("error");
        }
        if (passwordInp.value.length < 8 || passwordInp.value.length > 8 ) {
            paraPassword.innerText = "Invalid Password at Least 8 Characters";
            passwordInp.classList.add("error");
            return
        } else {
            if (passwordInp.value !== password) {
                paraPassword.innerText = "Invalid Password";
                passwordInp.classList.add("error");
            }
        }
    }
}

