const form = document.getElementById('form-inscricao');
const inputEmail = document.getElementById('email');
const erroEmail = document.getElementById('erro-email');
const inputTelefone = document.getElementById('telefone');
const erroTelefone = document.getElementById('erro-telefone');
function mostrarErro(input, spanErro, mensagem) {
    input.classList.add('input-erro');
    spanErro.textContent = mensagem;
}
function limparErro(input, spanErro) {
    input.classList.remove('input-erro');
    spanErro.textContent = '';
}
function validarEmail() {
    const valor = inputEmail.value.trim();
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!padraoEmail.test(valor)) {
        mostrarErro(inputEmail, erroEmail, 'Digite um e-mail válido (exemplo: nome@email.com).');
        return false;
    }

    limparErro(inputEmail, erroEmail);
    return true;
}
function validarTelefone() {
    const valor = inputTelefone.value.trim();

    if (/[a-zA-Z]/.test(valor)) {
        mostrarErro(inputTelefone, erroTelefone, 'O telefone não pode conter letras.');
        return false;
    }

    const apenasNumeros = valor.replace(/\D/g, '');

    if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
        mostrarErro(inputTelefone, erroTelefone, 'Digite DDD + número (10 ou 11 dígitos).');
        return false;
    }

    limparErro(inputTelefone, erroTelefone);
    return true;
}
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailValido = validarEmail();
    const telefoneValido = validarTelefone();

    if (emailValido && telefoneValido) {
        alert('E-mail e telefone validados com sucesso!');
    }
});
inputEmail.addEventListener('blur', validarEmail);
inputTelefone.addEventListener('blur', validarTelefone);