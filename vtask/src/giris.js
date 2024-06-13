// welcome.js

// URL'den parametreleri almak için kullanılan fonksiyon
const getParamsFromUrl = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const params = {};
    for (const [key, value] of searchParams) {
      params[key] = value;
    }
    return params;
  };
  
  // Sayfa yüklendiğinde çalışacak olan fonksiyon
  const showWelcomeMessage = () => {
    const params = getParamsFromUrl();
    const username = params.username || 'Guest'; // Eğer isim parametresi yoksa 'Guest' olarak varsayılır
    const surname = params.surname || '';
  
    const welcomeMessage = document.createElement('p');
    welcomeMessage.textContent = `Hoşgeldin, ${username} ${surname}!`;
  
    document.body.appendChild(welcomeMessage);
  };
  
  // Sayfa yüklendiğinde hoşgeldin mesajını göster
  document.addEventListener('DOMContentLoaded', showWelcomeMessage);
  