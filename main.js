document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('email-form');
  const doneMsg = document.querySelector('.w-form-done');
  const failMsg = document.querySelector('.w-form-fail');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const organization = document.getElementById('Organization').value.trim();
      const message = document.getElementById('Message').value.trim();
      
      if (!name || !email || !organization || !message) {
        failMsg.style.display = 'block';
        doneMsg.style.display = 'none';
        return;
      }

      // Hide form and fail message, show success message
      form.style.display = 'none';
      failMsg.style.display = 'none';
      doneMsg.style.display = 'block';
    });
  }
});
