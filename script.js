// Cadastro
const cadastroForm = document.getElementById("cadastroForm");
const cadastroMsg = document.getElementById("cadastroMsg");
cadastroForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const [nome, email, senha] = cadastroForm.querySelectorAll("input");
  localStorage.setItem("usuario", JSON.stringify({ nome: nome.value, email: email.value, senha: senha.value }));
  cadastroMsg.textContent = "Cadastro realizado com sucesso!";
  cadastroForm.reset();
});

// Contato
const contatoForm = document.getElementById("contatoForm");
const contatoMsg = document.getElementById("contatoMsg");
contatoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  contatoMsg.textContent = "Mensagem enviada! Obrigado pelo contato.";
  contatoForm.reset();
});
const nome = "William Silva";
const nomeElement = document.getElementById("nome");
let index = 0;

function digitar() {
  if (index < nome.length) {
    nomeElement.textContent += nome.charAt(index);
    index++;
    setTimeout(digitar, 150);
  }
}

digitar();



