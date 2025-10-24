const form = document.getElementById('form-contato');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  status.textContent = "Enviando mensagem...";
  status.style.color = "#00fff0";

  const data = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method || "POST",
      body: data
    });

    // Tenta analisar o retorno caso seja JSON
    let result;
    try {
      result = await response.json();
    } catch {
      result = null; // ignora se não for JSON
    }

    if (response.ok) {
      status.textContent = "✅ Mensagem enviada com sucesso!";
      status.style.color = "#00ff80";
      form.reset();
    } else {
      console.error("Erro no envio:", result || response.statusText);
      throw new Error("Erro no envio");
    }
  } catch (error) {
    console.error(error);
    status.textContent = "❌ Ocorreu um erro. Tente novamente mais tarde.";
    status.style.color = "#ff7070";
  }
});
