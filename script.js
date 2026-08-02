/*************************************************
 * JEJAKKU v1.0
 *************************************************/

const API_URL =
"https://script.google.com/macros/s/AKfycbysxCFK-hbrJIb2MU9lSXYHMYD4HboNY_TSlYQUOwgQMQsLPN-UNlRNmFQe_SPbFlAA/exec";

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

    const username =
    document.getElementById("username").value.trim();

    const password =
    document.getElementById("password").value.trim();

    if(username=="" || password==""){

        document.getElementById("info").innerHTML =
        "Username dan Password wajib diisi.";

        return;

    }

    const body = {

        action:"login",

        username:username,

        password:password

    };

    try{

        const res = await fetch(API_URL,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(body)

        });

        const hasil = await res.json();

        if(hasil.sukses){

            PETUGAS = hasil.nama;

            alert("Selamat datang "+PETUGAS);

        }else{

            document.getElementById("info").innerHTML =
            "Username atau Password salah.";

        }

    }catch(err){

        console.log(err);

        document.getElementById("info").innerHTML =
        "Tidak dapat terhubung ke server.";

    }

}
