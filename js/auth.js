const API = "http://localhost:5000";

// Mock Database for Users
function getUsersDB() {
    return JSON.parse(localStorage.getItem("users_db")) || [];
}

function saveUserToDB(user) {
    const users = getUsersDB();
    users.push(user);
    localStorage.setItem("users_db", JSON.stringify(users));
}

function findUser(mobile, password) {
    const users = getUsersDB();
    return users.find(u => u.mobile === mobile && u.password === password);
}

function checkUserExists(mobile) {
    const users = getUsersDB();
    return users.some(u => u.mobile === mobile);
}

async function handleLogin() {
    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    if (!mobile || !password) {
        alert("Please fill all fields");
        return;
    }

    try {
        // Try backend first (optional, falls back if fails)
        /* 
        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mobile, password })
        });
        const data = await res.json();
        */

        // MOCK LOGIC for robust demo
        const user = findUser(mobile, password);

        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
            alert("Login User Successful!");
            window.location.href = "index.html";
        } else {
            alert("Invalid credentials. Please register if you are new.");
        }
    } catch (error) {
        console.warn("Backend unavailable, using mock auth");
    }
}

async function handleRegister() {
    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    if (!name || !mobile || !password) {
        alert("Please fill all fields");
        return;
    }

    try {
        if (checkUserExists(mobile)) {
            alert("User already exists with this mobile number.");
            return;
        }

        const newUser = { name, mobile, password }; // In real app, never store plain text password
        saveUserToDB(newUser);

        alert("Registration Successful! Please Login.");
        window.location.href = "login.html";

    } catch (error) {
        console.error("Register Error:", error);
        alert("Something went wrong.");
    }
}
