/*************************************************
 * JEJAKKU v1.0
 *************************************************/

const API_URL =
"https://script.google.com/macros/s/AKfycbwgwpMgN69ZjjDRJTmAHh2-gSStoTH8xU6M7Qp00XUIkHA_rdQ8QEeF6DrfqzMPx5Kq/exec";

let PETUGAS = "";

/*************************************************
 * LOGIN
 *************************************************/

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("btnLogin")
        .addEventListener("click", login);

});

async function login(){

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if(username=="" || password==""){

        document.getElementById("info").innerHTML =
        "Username dan Password wajib diisi.";

        return;

    }

    try{

        const url =
        API_URL +
        "?action=login" +
        "&username=" + encodeURIComponent(username) +
        "&password=" + encodeURIComponent(password);

        const res = await fetch(url);

        const hasil = await res.json();

        if(hasil.sukses){

            PETUGAS = hasil.nama;

            alert("Selamat datang " + PETUGAS);

        }else{

            document.getElementById("info").innerHTML =
            "Username atau Password salah.";

        }

    }catch(err){

        console.error(err);

        document.getElementById("info").innerHTML =
        "Tidak dapat terhubung ke server.";

    }

}
