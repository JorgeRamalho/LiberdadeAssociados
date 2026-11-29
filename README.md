# Liberdade Associados

Site institucional do escritório Liberdade Associados para empresas e pessoas que buscam orientação em direito empresarial, de família, civil e tributário.

📂 **Repositório:** [github.com/JorgeRamalho/LiberdadeAssociados](https://github.com/JorgeRamalho/LiberdadeAssociados)

## Sobre

A Liberdade Associados apresenta um escritório de advocacia estratégica, com atuação em direito empresarial, de família, civil e tributário. O site reúne a apresentação do escritório, as áreas de atuação, o canal do cliente e os meios de contato, com navegação direta e a assistente virtual Libertina na página inicial.

## Funcionalidades

- Páginas de início, sobre, serviços, contato e canal do cliente
- Carrossel de destaques na página inicial, com avanço automático a cada 6 segundos, setas, indicadores e pausa quando o ponteiro está sobre ele
- Menu para telas menores, cabeçalho que muda ao rolar a página e botão de voltar ao topo
- Perguntas frequentes em sanfona, com uma resposta aberta por vez
- Formulário de contato com validação no navegador para nome, e-mail, telefone, assunto, área de atuação e mensagem; a confirmação aparece na própria página, sem envio a um servidor
- Opção no formulário para receber novidades e materiais jurídicos
- Assistente virtual Libertina na página inicial, com atalhos, respostas por palavras-chave e links para WhatsApp, e-mail e seções do site; no computador a janela abre ao carregar, e no celular permanece fechada até o visitante tocar no botão
- Botão flutuante de WhatsApp
- Página do canal do cliente que apresenta acompanhamento de processos, mensagens, documentos e agendamento

## Tecnologias

- HTML
- CSS
- JavaScript
- Google Fonts (Inter e Cormorant Garamond)
- SVG para o logotipo e o favicon

## Como executar

O projeto é um site estático. Não há `package.json` nem etapa de instalação.

```bash
git clone https://github.com/JorgeRamalho/LiberdadeAssociados.git
cd LiberdadeAssociados
```

Abra o arquivo `index.html` no navegador.

Para servir a pasta em um servidor local:

```bash
python3 -m http.server 8000
```

O site abre em `http://localhost:8000`.

## Estrutura do projeto

| Pasta ou arquivo | Função |
| --- | --- |
| `index.html` | Página inicial, com carrossel, perguntas frequentes, formulário e Libertina |
| `sobre.html` | História, missão e equipe |
| `servicos.html` | Áreas de atuação e atendimento |
| `contato.html` | Formulário e dados de contato |
| `canal-cliente.html` | Apresentação do canal do cliente |
| `css/style.css` | Estilos do site |
| `js/main.js` | Menu, rolagem, perguntas frequentes e formulário |
| `js/carousel.js` | Carrossel da página inicial |
| `js/chatbot.js` | Assistente Libertina |
| `assets/images/` | Logotipo e favicon em SVG |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
