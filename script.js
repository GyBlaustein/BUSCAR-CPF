document.addEventListener("DOMContentLoaded", () => {
    fetch('dados.json')
      .then(res => res.json())
      .then(banco => {
        let select = document.getElementById("valorDigitado");
        banco.forEach(pessoa => {
          let option = document.createElement("option");
          option.value = pessoa.cpf;
          option.text = `${pessoa.cpf} - ${pessoa.nome}`;
          select.appendChild(option);
        });
      });
  });
  
  function valor() {
    fetch('dados.json').then(resposta => resposta.json()).then(banco => {
      var identificador = document.getElementById("valorDigitado").value
      var encontrado = false
  
      banco.forEach(pessoa => {
        if (identificador == pessoa.cpf) {
          var linkSite = `<a href="${pessoa.link}" target="_blank">🌍 Saiba mais</a>`
          document.getElementById('imagem').innerHTML = pessoa.imagem
          document.getElementById('nome').innerHTML = `<strong>Nome:</strong> ${pessoa.nome}`
          document.getElementById('sobrenome').innerHTML = `<strong>Sobrenome:</strong> ${pessoa.sobrenome}`
          document.getElementById('cidade').innerHTML = `<strong>Cidade:</strong> ${pessoa.cidade}`
          document.getElementById('pais').innerHTML = `<strong>País:</strong> ${pessoa.pais}`
          document.getElementById('link').innerHTML = linkSite
          document.getElementById('erro').innerHTML = ""
          encontrado = true
        }
      })
  
      if (!encontrado) {
        document.getElementById('erro').innerHTML = "❌ CPF não encontrado"
        document.getElementById('resultado').innerHTML = ""
      }
    })
  }