$(document).ready(function () {
    $('#telefone').inputmask('(99) 99999-9999')
})

$(document).ready(function () {
    $('#cpf').inputmask('999.999.999-99')
})

$(document).ready(function () {
    $('#cep').inputmask('99999-999')
})



function validarSenha() {
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar").value;
    const erro = document.getElementById("erro");

    const tamanhoOK = senha.length >= 8;
    const maiuscula = /[A-Z]/.test(senha);
    const minuscula = /[a-z]/.test(senha);
    const numero = /[0-9]/.test(senha);
    const simbolo = /[^A-Za-z0-9]/.test(senha);

    if (!tamanhoOK || !maiuscula || !minuscula || !numero || !simbolo) {
      erro.textContent = "A senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.";
      return false; 
    }

    if (senha !== confirmar) {
      erro.textContent = "As senhas não coincidem.";
      return false; 
    }

    erro.textContent = "";
    return true; 
  }
