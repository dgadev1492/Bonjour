const $ = (e) => document.querySelector(e);

function saluer() {
    alert("Ça fonctionne sur mon Android !");
}

$("center span").innerText = new Date().getFullYear();
