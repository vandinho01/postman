const api = 'https://api.saipos.com/v1/support_tools'

function enviarNumero() {
      const numero = document.getElementById('numeroMesa').value;
      if (numero) {
        alert(`Número da mesa enviado: ${numero}`);
      } else {
        alert('Por favor, insira um número de mesa válido.');
      }
    }


  