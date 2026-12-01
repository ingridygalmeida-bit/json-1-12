async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(data)
    });
    return RESPONSE;
}

let form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    let dados = new FormData(form);
    
    let nome = dados.get("nome").trim();
    let email = dados.get("email").trim();
    let senha = dados.get("senha").trim();

 
    if (!nome || !email || !senha) {
        alert("Não pode deixar em branco!");
        return;
    }


    if (!email.includes("@") || !email.includes(".")) {
        alert("E-mail inválido!");
        return;
    }
    if (senha.length > 8) {
        alert("Senha muito longa!");
        return;
    }

    let sendData = {
        id: crypto.randomUUID(),
        nome: nome,
        email: email,
        senha: senha,
    };

    if (await create(sendData)) {
        console.log("dados enviados com sucesso");
    }
});
