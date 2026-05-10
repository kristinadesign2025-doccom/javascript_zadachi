let form = document.getElementById("userForm");
let result = document.getElementById("result");
let themeButton = document.getElementById("themeButton");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let lastName = document.getElementById("lastName").value;
    let firstName = document.getElementById("firstName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    result.innerHTML =
        "<div class='result-card'>" +
        "<h2>Введенные данные</h2>" +
        "<p><b>Фамилия:</b> " + lastName + "</p>" +
        "<p><b>Имя:</b> " + firstName + "</p>" +
        "<p><b>Почта:</b> " + email + "</p>" +
        "<p><b>Телефон:</b> " + phone + "</p>" +
        "</div>";
});

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Дневной режим";
    } else {
        themeButton.textContent = "Ночной режим";
    }
});
