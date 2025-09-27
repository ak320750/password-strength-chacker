const password = document.getElementById("passwordInput");
const strength = document.getElementById("strength");

password.addEventListener("input" ,()=> {
    const val =password.value;

if (val.length === 0) {
    strength.textContent = "-";
    strength.style.color = "black";
}



    if (val.length < 6) {
strength.textContent = "weak";
strength.style.color = "red";
    }
    else if (val.match(/[a-z]/) && val.match(/[0-9]/) && val.match(/[^A-Za-z0-9 ]/)) {
        strength.textContent = "strong";
        strength.style.color = "green";
    } 
    else {
        strength.textContent = "medium";
        strength.style.color = "orange";
    }
});