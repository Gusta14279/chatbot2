(function () {
    // Evita carregar duas vezes
    if (window.ChatWidgetLoaded) return;
    window.ChatWidgetLoaded = true;
  
    const CHAT_URL = "chat.html"; // Caminho para seu chat
    const BUTTON_COLOR = "#2563eb";
  
    const btn = document.getElementById("chatbot-btn");
    const chatWin = document.getElementById("chatbot-window");
    const closeBtn = document.getElementById("chatbot-close");
    const iframe = document.getElementById("chatbot-iframe");
  
    // Define a cor do botão dinamicamente
    btn.style.background = BUTTON_COLOR;
    document.getElementById("chatbot-header").style.background = BUTTON_COLOR;
    iframe.src = CHAT_URL;
  
    // Efeitos do botão
    btn.addEventListener("mouseover", () => (btn.style.transform = "scale(1.1)"));
    btn.addEventListener("mouseout", () => (btn.style.transform = "scale(1)"));
  
    // Exibe ou oculta o chat
    btn.addEventListener("click", () => {
      if (chatWin.style.display === "flex") {
        chatWin.style.display = "none";
      } else {
        chatWin.style.display = "flex";
        chatWin.style.flexDirection = "column";
      }
    });
  
    // Fechar chat
    closeBtn.addEventListener("click", () => {
      chatWin.style.display = "none";
    });
  
    // Responsividade
    const adjustLayout = () => {
      if (window.innerWidth < 520) {
        chatWin.style.width = "95%";
        chatWin.style.right = "2.5%";
        chatWin.style.height = "85%";
      } else {
        chatWin.style.width = "420px";
        chatWin.style.right = "24px";
        chatWin.style.height = "600px";
      }
    };
  
    window.addEventListener("resize", adjustLayout);
    adjustLayout(); // ajusta no carregamento
  })();
  