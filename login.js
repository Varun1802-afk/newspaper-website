const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = form.elements.email.value;
    const password = form.elements.password.value;

    let users = JSON.parse(localStorage.getItem("user")) || [];

    // find the user inside array
    const matchingUser = users.find(
        user => user.email === email && user.password === password
    );

    if (matchingUser) {
        alert(`Login successful: ${matchingUser.name}`);
    } else {
        alert("Invalid email or password");
    }
    form.reset();
});
