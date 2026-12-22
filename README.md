# Vértice Detail Studio

Modelo de site para apresentar a clientes de estética automotiva. A demonstração usa endereço, telefone, Instagram, horários e depoimentos fictícios. As imagens automotivas são ilustrativas.

## Abrir e adaptar

1. Extraia o ZIP inteiro e abra `index.html` no navegador. O site usa HTML, CSS e JavaScript e abre sem instalação ou servidor.
2. Edite `dados.js` para alterar marca, cidade, endereço, telefone, Instagram, serviços, galeria, horários, perguntas e depoimentos.
3. Edite o topo de `estilo.css` para trocar as cores. Coloque as fotos do cliente na pasta `assets` e atualize os caminhos e textos alternativos em `dados.js`. A capa e a foto da seção do estúdio são apontadas no `index.html`.
4. No `index.html`, ajuste o título da página, o texto principal, as metas de compartilhamento, o símbolo da marca e as descrições que forem específicas da demonstração. Para o compartilhamento funcionar após publicar, troque a URL de `og:image` por uma URL absoluta do domínio do cliente.

## Ativar o contato e publicar

1. Troque os dados fictícios pelos dados reais. Em `contato.whatsapp`, use apenas dígitos com o código do país e DDD, por exemplo `5511999999999`. Em `contato.mapa`, cole o link do endereço comercial verificado.
2. Troque `demonstracao: true` por `demonstracao: false` em `dados.js`. O formulário vai montar uma mensagem e abrir o WhatsApp. O visitante poderá revisar e enviar a mensagem no aplicativo.
3. Teste os links e o orçamento antes de publicar. Envie os arquivos extraídos para a raiz da hospedagem, mantendo a pasta `assets`. Para que a versão real possa ser indexada, remova a meta `robots` com `noindex, nofollow` e configure o domínio definitivo na URL canônica e no sitemap.
