//signIn.html
const username = document.querySelector("#username"),
    password = document.querySelector("#password"),
    signInForm = document.querySelector("#sign-in-form"),
    accountParagraph = document.querySelector("#account-paragraph");

const signedInMessage = document.createElement("p");
accountParagraph.parentNode.insertBefore(signedInMessage, accountParagraph);

signInForm.addEventListener("submit", signIn);

function signIn(e) {
    e.preventDefault();

    if (username.value === "mandy" && password.value === "choklad") {
        signedInMessage.textContent = "You're now signed in";
    } else {
        signedInMessage.textContent = "The username or password is incorrect";
    }

    if (password.value.length <= 4) {
        signedInMessage.textContent +=
            " and the password needs to be longer than 4 characters";
    }
}
