function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user !== "" && pass !== "") {
            window.location.href = "home.html";
  } else {
    document.getElementById("msg").innerText = "Please enter details!";
    document.getElementById("msg").style.color = "red";
  }
}