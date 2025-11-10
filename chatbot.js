const btn = document.getElementById('chatbot-button');
const win = document.getElementById('chatbot-window');
const closeBtn = document.getElementById('chatbot-close');

// Abrir o chatbot ao clicar no botão flutuante
btn.onclick = () => win.style.display = 'flex';

// Fechar o chatbot ao clicar no botão de fechar
closeBtn.onclick = () => win.style.display = 'none';
