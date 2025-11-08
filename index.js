let Login = document.querySelector(".Login");
let SignIn = document.querySelector(".SignIn");
let ShowSignUp = document.getElementById("ShowSignUp");
let ShowLogin = document.getElementById("ShowLogin");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");

ShowSignUp.addEventListener("click", () => {
    Login.style.display = "none";
    SignIn.style.display = "block";
});
ShowLogin.addEventListener("click", () => {
    SignIn.style.display = "none";
    Login.style.display = "block";
});


let popup = document.createElement("div");
popup.classList.add("messageBox");
document.body.appendChild(popup);

function showMessage(text) {
    popup.textContent = text;
    popup.style.display = "block";
    setTimeout(() => {
        popup.style.display = "none"
    }, 2000)
}

btn1.addEventListener("click", () => {
    let inputs = Login.querySelectorAll("input");
    let empty = false;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            empty = true;
        }
    });

    if (empty) {
        showMessage(" ⚠️ ");
    } else {
        showMessage(" ✅ Login Successful! ");
    }
    clearinputs(Login);
});

btn2.addEventListener("click", () => {
    let inputs = SignIn.querySelectorAll("input");
    let empty = false;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            empty = true;
        }
    });

    if (empty) {
        showMessage(" 😒 ");
    } else {
        showMessage("✅ SignIn Successful! ");
        setTimeout(() => {
            SignIn.style.display = "none";
            Login.style.display = "block";
        }, 2000);
    }
    clearinputs(SignIn);
});


