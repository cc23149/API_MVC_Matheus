// Seleciona elementos do HTML o formulário e os inputs
const form = document.querySelector("form");
const inputUser = document.getElementById("username");
const inputSenha = document.getElementById("password");


// Elemento para mensagens de erro/sucesso
let mens = document.getElementById("mens");
if (!mens) {
    mens = document.createElement("p");
    mens.id = "mens";
    mens.style.marginBottom = "10px";
    form.appendChild(mens);
}

[inputUser, inputSenha].forEach(input => {
    input.addEventListener("focus", () => {
        mens.innerText = "";
    });
});

//função para fazer login que é chamada na função de login principal
async function fazerLogin(username, senha) {
    try {
        const res = await fetch("http://localhost:8081/usuarios/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, senha })
        });
        return await res.json();
    } catch (error) {
        mens.innerText = "Erro ao conectar com o servidor.";
        mens.style.color = "red";
        return null;
    }
}


//função para cadastrar usuário que é chamado na função de login caso o usuário não exista
async function cadastrarUsuario(username, senha, role) {
    try {
        const res = await fetch("http://localhost:8081/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, senha, role })
        });
        if (res.ok) return true;
        else {
            const erro = await res.json();
            mens.innerText = "Erro ao cadastrar: " + (erro.erro || "desconhecido");
            mens.style.color = "red";
            return false;
        }
    } catch (error) {
        mens.innerText = "Erro ao conectar com o servidor.";
        mens.style.color = "red";
        return false;
    }
}

// Função principal de login que é chamada quando o formulário é submetido no botão enviar
async function loginUsuario(e) {
    e.preventDefault();

    const username = inputUser.value.trim();
    const senha = inputSenha.value.trim();

    //verifica se os campos estão preenchidos corretamente
    if (!username || !senha) {
        mens.innerText = "Preencha todos os campos.";
        mens.style.color = "red";
        return;
    }
    if (username.length > 10) {
        mens.innerText = "O username não pode ter mais que 10 caracteres.";
        mens.style.color = "red";
        return;
    }

    //se sim chama a função de fazer login
    const resposta = await fazerLogin(username, senha);

    //verifica se retornou o token e armazena no localStorage
    if (resposta && resposta.token) {
        localStorage.setItem("token", resposta.token);
        localStorage.setItem("usuario", username);
        mens.innerText = "✅ Login realizado com sucesso!";
        mens.style.color = "green";
    } else {
        mens.innerText = "Usuário não encontrado ou senha incorreta.";
        mens.style.color = "red";

        if (confirm("Deseja cadastrar este usuário?")) {
            let role = prompt("Informe a role do usuário (padrão: adm, professor):");
            if (!role) role = "user";

            const cadastrado = await cadastrarUsuario(username, senha, role);
            if (cadastrado) {
                mens.innerText = "✅ Usuário cadastrado com sucesso! Agora faça login.";
                mens.style.color = "green";
            }
        }
    }
}

//faz com que a função de login seja chamada quando o formulário for submetido
form.addEventListener("submit", loginUsuario);
