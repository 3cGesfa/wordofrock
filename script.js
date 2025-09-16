document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const responseDiv = document.getElementById('form-response');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
      responseDiv.textContent = 'Por favor, preencha todos os campos.';
      responseDiv.style.color = 'red';
      return;
    }

    // Simulação de envio
    responseDiv.textContent = 'Mensagem enviada! Obrigado, ' + name + '.';
    responseDiv.style.color = 'lightgreen';

    form.reset();
  });
});