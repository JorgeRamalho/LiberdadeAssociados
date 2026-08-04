(() => {
  const chatToggle = document.getElementById('chatToggle');
  const chatClose = document.getElementById('chatClose');
  const chatbot = document.getElementById('chatbot');
  const chatMessages = document.getElementById('chatMessages');
  const chatQuick = document.getElementById('chatQuick');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');

  if (!chatToggle || !chatbot || !chatMessages || !chatQuick || !chatForm || !chatInput) {
    return;
  }

  const whatsappUrl =
    'https://wa.me/551140001234?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20da%20Liberdade%20Associados.';

  const quickReplies = [
    { label: 'Áreas de atuação', key: 'servicos' },
    { label: 'Agendar consulta', key: 'consulta' },
    { label: 'Horários', key: 'horario' },
    { label: 'Falar com humano', key: 'humano' },
  ];

  const responses = [
    {
      keys: ['servicos', 'serviços', 'areas', 'áreas', 'atuacao', 'atuação', 'empresa', 'familia', 'família', 'civil', 'tributario', 'tributário'],
      reply:
        'Atuamos em Direito Empresarial, Família, Civil e Tributário. Posso te ajudar a escolher a área ideal ou você pode ver mais detalhes na seção Serviços.',
      actions: [
        { label: 'Ver serviços', href: '#servicos' },
        { label: 'Agendar consulta', key: 'consulta' },
      ],
    },
    {
      keys: ['consulta', 'agendar', 'orcamento', 'orçamento', 'especialista', 'advogado'],
      reply:
        'Perfeito. Você pode preencher o formulário de contato ou falar direto pelo WhatsApp com nossa equipe.',
      actions: [
        { label: 'Ir para contato', href: '#contato' },
        { label: 'Abrir WhatsApp', href: whatsappUrl, external: true },
      ],
    },
    {
      keys: ['horario', 'horário', 'horarios', 'horários', 'atendimento', 'funcionamento'],
      reply:
        'Nosso atendimento comercial é de segunda a sexta, das 9h às 18h. Em urgências, use o WhatsApp para resposta mais rápida.',
      actions: [
        { label: 'WhatsApp', href: whatsappUrl, external: true },
        { label: 'Enviar e-mail', href: 'mailto:contato@liberdadeassociados.com' },
      ],
    },
    {
      keys: ['humano', 'whatsapp', 'telefone', 'ligar', 'contato', 'email', 'e-mail'],
      reply:
        'Claro. Você pode falar conosco por WhatsApp, telefone (11) 4000-1234 ou e-mail contato@liberdadeassociados.com.',
      actions: [
        { label: 'WhatsApp', href: whatsappUrl, external: true },
        { label: 'Formulário', href: '#contato' },
      ],
    },
    {
      keys: ['preco', 'preço', 'valor', 'custo', 'pagamento', 'honorario', 'honorário'],
      reply:
        'Os valores variam conforme a complexidade do caso. Na primeira consulta alinhamos escopo, prazos e formas de pagamento (incluindo Pix e parcelamento).',
      actions: [
        { label: 'Agendar consulta', key: 'consulta' },
        { label: 'Ver FAQ', href: '#faq' },
      ],
    },
    {
      keys: ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'hello', 'hi'],
      reply:
        'Olá! Eu sou a Libertina, assistente virtual da Liberdade Associados. Posso ajudar com áreas de atuação, agendamento ou contato com um especialista.',
      actions: quickReplies.map(({ label, key }) => ({ label, key })),
    },
  ];

  const fallback =
    'Não tenho essa informação com precisão ainda. Posso te direcionar para o formulário de contato ou para um atendimento humano no WhatsApp.';

  let started = false;
  let typing = false;

  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
  const isOpen = () => chatbot.classList.contains('open');

  const setOpen = (open, { focus = true } = {}) => {
    chatbot.hidden = !open;
    chatbot.classList.toggle('open', open);
    chatToggle.classList.toggle('is-hidden', open);
    chatToggle.setAttribute('aria-expanded', String(open));
    chatToggle.setAttribute('aria-label', 'Abrir chat com Libertina');

    if (open && !started) {
      started = true;
      bootConversation();
    }

    if (open && focus) {
      chatInput.focus();
    }
  };

  const scrollToBottom = () => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const createMessage = (text, type) => {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble chat-bubble-${type}`;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    scrollToBottom();
    return bubble;
  };

  const createActions = (actions = []) => {
    if (!actions.length) return;

    const wrap = document.createElement('div');
    wrap.className = 'chat-actions';

    actions.forEach((action) => {
      if (action.href) {
        const link = document.createElement('a');
        link.className = 'chat-action';
        link.href = action.href;
        link.textContent = action.label;
        if (action.external) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        } else {
          link.addEventListener('click', () => setOpen(false));
        }
        wrap.appendChild(link);
      } else {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'chat-action';
        button.textContent = action.label;
        button.addEventListener('click', () => handleUserMessage(action.label, action.key));
        wrap.appendChild(button);
      }
    });

    chatMessages.appendChild(wrap);
    scrollToBottom();
  };

  const showTyping = () => {
    const el = document.createElement('div');
    el.className = 'chat-bubble chat-bubble-bot chat-typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(el);
    scrollToBottom();
    return el;
  };

  const renderQuickReplies = () => {
    chatQuick.innerHTML = '';
    quickReplies.forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chat-quick-btn';
      button.textContent = item.label;
      button.addEventListener('click', () => handleUserMessage(item.label, item.key));
      chatQuick.appendChild(button);
    });
  };

  const findResponse = (text, key) => {
    const normalized = text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (key) {
      const byKey = responses.find((item) => item.keys.includes(key));
      if (byKey) return byKey;
    }

    return responses.find((item) =>
      item.keys.some((keyword) => {
        const clean = keyword
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
        return normalized.includes(clean);
      })
    );
  };

  const botReply = (text, actions = []) => {
    typing = true;
    const typingEl = showTyping();

    window.setTimeout(() => {
      typingEl.remove();
      createMessage(text, 'bot');
      createActions(actions);
      typing = false;
      scrollToBottom();
    }, 650);
  };

  const handleUserMessage = (text, key) => {
    const message = text.trim();
    if (!message || typing) return;

    createMessage(message, 'user');
    const match = findResponse(message, key);

    if (match) {
      botReply(match.reply, match.actions || []);
    } else {
      botReply(fallback, [
        { label: 'Ir para contato', href: '#contato' },
        { label: 'Falar no WhatsApp', href: whatsappUrl, external: true },
      ]);
    }
  };

  const bootConversation = () => {
    createMessage(
      'Olá! Eu sou a Libertina, assistente virtual da Liberdade Associados. Como posso ajudar você hoje?',
      'bot'
    );
    createActions(quickReplies.map(({ label, key }) => ({ label, key })));
    renderQuickReplies();
  };

  chatToggle.addEventListener('click', () => {
    if (!isOpen()) {
      setOpen(true);
    }
  });

  if (chatClose) {
    chatClose.addEventListener('click', () => setOpen(false));
  }

  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = chatInput.value.trim();
    if (!value) return;
    chatInput.value = '';
    handleUserMessage(value);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
    }
  });

  // Desktop: janela aberta. Mobile: só o botão para abrir a Libertina.
  setOpen(!isMobile(), { focus: false });
})();
