const chatbot = document.getElementById('chatbot');
const startChat = document.getElementById('startChat');
const closeChat = document.getElementById('closeChat');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatBody = document.getElementById('chatBody');

startChat.addEventListener('click', () => {
  chatbot.classList.remove('hidden');
});

closeChat.addEventListener('click', () => {
  chatbot.classList.add('hidden');
});

function appendMessage(role, text) {
  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

sendBtn.addEventListener('click', () => {
  const text = userInput.value.trim();
  if (!text) return;

  appendMessage('user', text);
  userInput.value = '';

  setTimeout(() => {
    const responses = [
      '🔮 星が告げています...今日は新しいチャンスが舞い込むでしょう！',
      '💫 今週は直感を信じると良い結果が出そうです。',
      '🌙 少し休息を取ると、運気が回復します。',
      '☀️ あなたの笑顔が周囲に幸せを広げます！'
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    appendMessage('bot', reply);
  }, 800);
});

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});
