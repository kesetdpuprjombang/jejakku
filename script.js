// GANTI DENGAN URL WEB APP ANDA
const API_URL = "https://script.google.com/macros/s/AKfycbysxCFK-hbrJIb2MU9lSXYHMYD4HboNY_TSlYQUOwgQMQsLPN-UNlRNmFQe_SPbFlAA/exec";

document.getElementById("btnLogin").addEventListener("click", login);

async function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        document.getElementById("info").innerHTML = "Username dan Password wajib diisi";
        return;
    }

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                action: "login",
                username: username,
                password: password
            })
        });

        const hasil = await response.json();

        if (hasil.success) {

            localStorage.setItem("petugas", hasil.nama);

            alert("Login berhasil");

        } else {

            document.getElementById("info").innerHTML = "Username atau Password salah";

        }

    } catch (e) {

        console.error(e);
        document.getElementById("info").innerHTML = "Tidak dapat terhubung ke server.";

    }

}
