// DATA USER (sementara hardcode dulu)
const users = [
  {
    username: "admin",
    password: "123",
    role: "admin"
  },
  {
    username: "superadmin",
    password: "123",
    role: "superadmin"
  }
];

// LOGIN
const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      // simpan login
      localStorage.setItem("user", JSON.stringify(user));

      // redirect
      window.location.href = "/src/admin/dashboard.html";
    } else {
      error.textContent = "Username atau password salah!";
    }
  });
}

// CEK LOGIN (untuk dashboard)
export function checkLogin() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "/src/admin/login.html";
  }

  return user;
}

// LOGOUT
export function logout() {
  localStorage.removeItem("user");
  window.location.href = "/src/admin/login.html";
}