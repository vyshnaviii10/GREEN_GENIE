// chatbot-client.js
// small client to open a chat window and call /api/chat
(function(){
  // attach openChatbot to window
  window.openChatbot = async function(){
    if(document.getElementById('gg-chat-window')){
      // already open => focus
      return;
    }
    // create window
    const win = document.createElement('div'); win.id='gg-chat-window'; win.className='chat-window fade-in';
    win.innerHTML = `
      <header>
        <div>💬 GreenGenie</div>
        <div><button id="gg-close" style="background:transparent;border:none;color:white;font-size:18px">✕</button></div>
      </header>
      <div class="chat-body" id="gg-messages"></div>
      <div class="chat-input">
        <input id="gg-input" placeholder="${(typeof TEXTS!=='undefined')?TEXTS[getLang()].chatbotPlaceholder:'Ask about crops...'}" />
        <button id="gg-send">Send</button>
      </div>`;
    document.body.appendChild(win);

    document.getElementById('gg-close').onclick = ()=> { win.remove(); };

    const append = (who, text)=>{
      const container = document.getElementById('gg-messages');
      const box = document.createElement('div');
      box.style.margin = '8px 0';
      if(who==='user'){
        box.style.textAlign='right';
        box.innerHTML = `<div style="display:inline-block;background:#e8f5e8;padding:8px;border-radius:8px">${escapeHtml(text)}</div>`;
      } else {
        box.style.textAlign='left';
        box.innerHTML = `<div style="display:inline-block;background:#fff;padding:8px;border-radius:8px;box-shadow:0 4px 10px rgba(0,0,0,0.04)">${escapeHtml(text)}</div>`;
      }
      container.appendChild(box);
      container.scrollTop = container.scrollHeight;
    };

    const send = async ()=>{
      const input = document.getElementById('gg-input');
      const msg = input.value.trim();
      if(!msg) return;
      append('user', msg);
      input.value='';
      append('bot', 'Typing...');
      const messages = [{role:'user', content: msg}];
      try {
        const res = await fetch('/api/chat', {
          method:'POST',
          headers:{ 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, lang: getLang() })
        });
        const data = await res.json();
        // replace last 'Typing...' with real reply
        const container = document.getElementById('gg-messages');
        container.lastChild.remove();
        append('bot', data.reply || 'Sorry, no reply.');
      } catch(err){
        console.error(err);
        const container = document.getElementById('gg-messages');
        container.lastChild.remove();
        append('bot', 'Error contacting assistant.');
      }
    };

    document.getElementById('gg-send').onclick = send;
    document.getElementById('gg-input').addEventListener('keydown', (e)=>{ if(e.key==='Enter') send(); });
  };

  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, (m)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
})();
