document.getElementById("form").addEventListener("submit", function(e){

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        college: document.getElementById("college").value,
        team: document.getElementById("team").value,
        idea: document.getElementById("idea").value
    };

    // save locally (demo)
    let list = JSON.parse(localStorage.getItem("hackathonUsers")) || [];
    list.push(data);
    localStorage.setItem("hackathonUsers", JSON.stringify(list));

    document.getElementById("msg").innerText =
        "✅ Registration successful!";

    document.getElementById("form").reset();
});