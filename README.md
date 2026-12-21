# Radar

App que encontra negócios de Uberlândia com presença online fraca, dá uma nota de 0 a 100 para cada um e me ajuda a criar e publicar uma página de proposta para os melhores. Eu mostro a página ao dono do negócio e ofereço o trabalho. O app roda no meu computador e não manda nenhuma mensagem: a abordagem é sempre feita por mim.

**O código é privado. Este repositório mostra as telas, as páginas que o Radar já produziu e as decisões do projeto. Posso mostrar o código numa conversa.**

TypeScript · React · Fastify · SQLite · MapLibre · Cloudflare Pages · Claude Code

![Tela Início do Radar: o funil de vendas e os próximos passos do dia, com dados inventados](telas/01-inicio.png)

## Em números

- **Menos de um mês** da primeira linha (20/11/2026) até o app em uso.
- **6 páginas de proposta** publicadas, para academias, clínicas e escritórios de advocacia.
- **228 commits** e **mais de 2 mil testes automáticos**.
- **48 decisões** registradas, cada uma num arquivo com o contexto e as alternativas descartadas.
- **14 sites de referência por nicho**, que eu escolhi e organizei, com prints do celular e do computador.

## Vídeo



https://github.com/user-attachments/assets/efb6d13b-71b4-441f-83ad-a92883884550



## Uma página feita com o Radar

Esta página nasceu de uma proposta **não encomendada**: fiz a original para mostrar ao dono de uma academia de verdade, que não é meu cliente. Aqui ela aparece com uma academia fictícia no lugar.

### Colina Fitness (academia fictícia)

**[Abrir a página de demonstração](https://renanctdev.github.io/radar-vitrine/colina/)** (funciona no celular e no computador)

A academia da proposta original tem musculação, quadras e piscina no mesmo prédio, e não tinha site. A ideia era "um prédio, muitas salas: cada um da família treina o seu esporte, todos no mesmo endereço". A página tem salas que passam de lado, uma grade de horários por dia, um formulário que já abre o WhatsApp com a mensagem pronta e um texto que se acende conforme a pessoa rola a página. Os preços aparecem como "R$ XX" de propósito: a página nunca inventa um número, e o valor fica para o dono preencher.

O link acima é uma **cópia de demonstração**: o nome e a logo são inventados, e o endereço, as avaliações, os contatos e as fotos foram trocados por exemplos. A proposta original usa o nome e as fotos da própria academia e as avaliações reais do Google.

![Primeira tela da página de demonstração da Colina Fitness no computador](paginas/colina-computador.jpg)

![Seções "As salas da Colina" e "Avaliações" da página de demonstração no computador](paginas/colina-secoes.jpg)

![Três telas da página da Colina no celular](paginas/colina-celular.jpg)

Outras cinco estão no ar: outra academia, uma clínica de olhos, duas clínicas odontológicas e um escritório de advocacia.

## Como uma página é feita

Cada página é desenhada para um negócio, do zero. Não existe modelo pronto em que só o nome muda.

1. **A ficha do negócio.** O app junta o que a pesquisa achou (sem site, site lento, sem botão de WhatsApp, nota no Google) numa ficha com um botão "Copiar". A ficha não leva telefone, e-mail nem nome de sócio.
2. **O material.** Eu entrego um print do Instagram do negócio (o app nunca abre redes sociais), a logo, a cor principal, as fotos e as avaliações do Google, que eu copio e colo.
3. **O diretor de arte.** Na IDE, um comando meu para o Claude Opus lê a ficha, o material e a coleção de referências do nicho, escolhe 2 ou 3 referências e escreve um pedido novo só para aquele negócio: o conceito, o que pegar e o que **não** pegar de cada referência, as cores com o papel de cada uma e as seções. Depois monta uma pasta separada para o cliente, só com o que é preciso.
4. **A construção.** O Claude Sonnet faz a página nessa pasta, em HTML, CSS e JavaScript simples, com tudo dentro dela (fontes e fotos incluídas). Ele baixa fotos de bancos grátis que permitem uso comercial e anota a origem de cada uma. Depois se fotografa no celular (390 px) e no computador (1280 px) com um script de Puppeteer, compara com as referências e se corrige.
5. **As regras contra "cara de IA".** Escrevi listas do que não fazer: frases que denunciam texto de IA, padrões visuais repetidos, travessão e foto de banco fingindo ser do negócio. Também há as regras de cada nicho: para dentista, nada de preço nem de "antes e depois" (regras do CFO); para advocacia, as da OAB.
6. **A revisão e a publicação.** Eu subo a pasta no app e vejo a página dentro de um celular e de uma janela de computador. Quando aprovo, o app publica no Cloudflare Pages com um link próprio por negócio, `noindex` e uma política de segurança por página. Quando um negócio fechar, o app troca o contato de exemplo pelo WhatsApp real.
7. **A medição de visitas.** Um script meu, com uma função do Cloudflare e um banco D1 no plano grátis, conta as visitas e os cliques no WhatsApp. O celular me avisa quando alguém abre uma proposta, e assim sei a hora certa de visitar o negócio.

**Primeiro tentei automatizar tudo.** A primeira versão montava as páginas com blocos fixos, e o próprio app chamava a IA, isolada, para escrever três direções de design, montar a página e revisá-la. Havia até uma fila de "robôs" que fazia vários negócios de uma vez. Era seguro, mas as páginas saíam parecidas: a academia ficava com a cara do dentista. Por isso troquei para o jeito de agora, em que eu acompanho a IA na IDE. O fluxo antigo ficou desligado no app, sem ser apagado.

## Telas do app

As telas usam um banco de demonstração: negócios, CNPJs, notas e resultados são inventados. Antes de cada print, um verificador confere que nenhum dado real aparece. Por isso há negócios fechados e valores nas telas, que não são os meus números reais (veja o Status mais abaixo).

**Mapa:** os negócios de Uberlândia num raio de busca, coloridos pela etapa do funil. Dá para escolher um ou vários e mandar pesquisar.

![Mapa de Uberlândia com os pontos dos negócios de demonstração e o resumo da área](telas/02-mapa.png)

**Funil:** os negócios em cada etapa, com a nota de 0 a 100.

![Tela Funil com a lista de negócios para decidir e suas notas](telas/03-funil.png)

**Propostas:** um passo a passo por negócio (material, página, publicação, abordagem, reunião e resultado), com a página dentro de um celular. Quem fecha ganha um passo a mais, a página do cliente com o WhatsApp real: por isso aparecem "7 de 7" e "8 de 8". A página de exemplo dentro do celular foi feita com os blocos da primeira versão; as páginas de verdade estão acima.

![Tela Propostas com a ficha de um negócio de demonstração e a página no celular](telas/04-proposta-celular.png)

**Resultados:** abordagens, reuniões e fechamentos, por nicho e por faixa de nota, e uma planilha para ajustar a nota e o preço depois.

![Tela Resultados com números de demonstração](telas/05-resultados.png)

## Como funciona

1. **Importação.** Baixa a base aberta de CNPJ da Receita Federal (uns 7 GB) e guarda as empresas ativas de Uberlândia.
2. **Mapa.** Transforma cada endereço em coordenada (Nominatim, 1 consulta por segundo) e mostra os negócios no mapa, com busca por raio.
3. **Pesquisa.** Visita só a página inicial do site de cada negócio e procura Instagram (só o link), botão de WhatsApp e sinais de SEO. Respeita o `robots.txt`, faz uma requisição a cada 5 segundos por domínio e para no primeiro bloqueio.
4. **Nota.** Calcula de 0 a 100 com pesos que ficam num arquivo comentado, com o motivo de cada ponto. A nota nunca é gravada: é calculada na hora, para os pesos poderem mudar.
5. **Página de proposta.** Eu escolho quais negócios recebem página, e ela é feita como está descrito acima.
6. **Publicação.** A página vai para o Cloudflare Pages, e eu abordo o dono do negócio.
7. **Resultado.** Eu registro à mão a abordagem, a reunião e se fechou, recusou ou não respondeu.

```
Tela (React) ──► Servidor local (Fastify, só 127.0.0.1) ──► SQLite
                      │
                      ├─ Receita Federal (base aberta de CNPJ)
                      ├─ Nominatim (endereço em coordenada)
                      ├─ Sites dos negócios (1 requisição a cada 5 s, com robots.txt)
                      ├─ Google Places (cota baixa, contada antes de cada chamada)
                      ├─ Cloudflare Pages (publicação) + D1 (contagem de visitas)
                      └─ ntfy (avisos no meu celular)

IDE ──► Claude Code (Opus escreve o pedido, Sonnet faz a página) ──► pasta do cliente ──► upload no app
```

## Stack

- **Linguagem e tela:** TypeScript no servidor e na tela; React, React Router, TanStack Query e MapLibre com mapa do OpenStreetMap (OpenFreeMap).
- **Servidor e dados:** Fastify; SQLite com `better-sqlite3`, SQL escrito à mão e sempre parametrizado, e 21 migrações numeradas.
- **Validação e testes:** Zod valida tudo que entra (configuração, API, arquivos); Vitest roda os testes.
- **Publicação:** Cloudflare Pages, Pages Functions e D1 (plano grátis), enviados com o Wrangler.
- **Prints e IA:** Puppeteer, usando o Chrome instalado, para os prints das páginas; Claude Code para as tarefas de IA, sem API paga.

## Regras do projeto

Estas são regras que eu defini e que só eu posso mudar.

**Roda no meu computador.** Servidor e tela escutam só em `127.0.0.1`, e o banco fica na minha máquina. Na internet ficam só as páginas publicadas e a contagem de visitas delas.

**Contato humano.** Não existe mensagem automática, bot de WhatsApp nem e-mail em massa. O app prepara a página, mas quem fala com o dono do negócio sou eu.

**Respeito às fontes.** Se o site pede para não ser visitado, o app não visita. Se aparece CAPTCHA ou bloqueio, ele para em vez de tentar contornar: nada de proxy, troca de IP ou disfarce de navegador. Redes sociais não são acessadas; o link vem do próprio negócio ou de um print que eu tiro.

**Custo zero.** Nada com pagamento mensal. A única API paga é o Google Places, com teto de 30 consultas por dia e 990 por mês. O app reserva cada chamada antes de fazê-la e para sozinho no limite.

**Dado do Google com validade.** Os termos do Google limitam o que posso guardar. Da busca, o app guarda só o identificador do lugar e uma faixa da avaliação (por exemplo "4,0 ou mais"), e apaga tudo depois de 30 dias. As fotos do perfil só ficam quando escolho uma para a página, com o crédito de quem a postou; as outras somem em 30 dias.

**Privacidade.** Só dados públicos de empresas. Telefones e e-mails não vão para a IA, para os logs, para a planilha nem para as páginas; no app, só aparecem depois de um clique.

**Cada etapa aprovada por mim.** O trabalho foi dividido em etapas, e eu aprovava cada uma antes de começar a próxima.

## Como o projeto está construído

- **Decisões registradas.** Cada mudança de regra vira um arquivo curto com o contexto, a decisão e as alternativas descartadas. Hoje são 48.
- **Testes que vigiam as regras, não só o código.** Um teste falha se alguma parte do app, fora da função permitida, chamar o Google, se um telefone puder chegar à IA ou a um log, ou se o comando da IA ganhar acesso ao terminal ou à internet.
- **Checagens a cada commit.** O commit só passa se formatação, lint, tipos e testes passarem. Há uma varredura de segredos no commit e outra no CI, e o logger esconde chaves e tokens.
- **Uma vitrine sem dado real.** Para gerar estas telas, criei um banco de demonstração separado, com 78 negócios inventados, e um verificador que reprova o print se aparecer um CNPJ real, um telefone ou um nome fora da lista.

## Status

O Radar é recente: comecei a construir em 20 de novembro de 2026, e em menos de um mês ele saiu da ideia para um app que eu já uso. Nesse tempo vieram as nove etapas do plano (da importação dos dados até o registro de resultados), uma reforma inteira das telas, o novo jeito de fazer as páginas e a medição de visitas.

Agora estou começando as abordagens. Os primeiros contatos já aconteceram: um negócio não quis conversar, e uma academia que visitei pessoalmente segue em conversa. Ainda não fechei nenhum cliente.

## O que aprendi

- **Dados públicos de empresas no Brasil:** como a base aberta de CNPJ da Receita é organizada e como filtrar só o que interessa de um download de 7 GB.
- **Mapa com milhares de pontos:** transformar endereços em coordenadas respeitando o limite do serviço e mostrar tudo de um jeito que dê para usar.
- **Termos de uso de APIs:** o que o Google deixa guardar e por quanto tempo, e como contar a cota antes de gastá-la.
- **Trabalhar com IA de forma conduzida:** regras escritas, plano aprovado antes de cada etapa, decisões registradas e testes que vigiam as regras. Também aprendi que um pedido escrito para cada caso funciona melhor do que um modelo genérico.
- **Segurança de uma página publicada:** política de segurança (CSP) por página, `noindex` e segredos que nunca saem do `.env`.

## O que faria diferente

- **Falaria com os donos dos negócios antes.** Construí as nove etapas antes do primeiro contato. Hoje eu faria uma página quase à mão, mostraria a uns cinco donos e só depois automatizaria o resto.
- **Não automatizaria a criação da página tão cedo.** O fluxo com robôs funcionava, mas as páginas saíam iguais. Trocar custou retrabalho, e o que deu certo foi eu acompanhar a IA na IDE.
- **Calibraria a nota com dados reais.** Os pesos da nota ainda são suposições minhas. O registro de resultados e a planilha já estão prontos para isso; faltam abordagens suficientes.

## Como desenvolvi

Desenvolvi o Radar com ferramentas de IA para programação, principalmente o Claude Code, num processo que eu conduzi do começo ao fim. Dividi o projeto em etapas, defini as regras que o app não pode quebrar, aprovava o plano de cada etapa antes de começar e testava o resultado antes de seguir para a próxima. Cada decisão ficou registrada no repositório. Também montei as coleções de referências de sites que servem de base para as páginas de cada nicho e escrevi as regras de design que a IA segue.

## Onde entra a IA no produto

Dentro do app, a busca, o filtro, a nota e o banco não usam IA: são regras fixas que dá para ler e testar. A IA entra em tarefas pontuais, como a auditoria de SEO de um site e a criação das páginas de proposta, e roda pelo Claude Code do meu computador, sem API paga. O que vai para a IA não leva telefones, e-mails nem nomes de sócios.

## Por que fiz

Eu estava procurando emprego e trabalhos como freelancer, e precisava de uma nova fonte de renda. Na mesma época vi o vídeo de um desenvolvedor de fora com um app parecido, para outro fim, e achei o design muito bonito e organizado. A ideia de juntar os negócios locais de Uberlândia e dar uma nota para cada um veio de mim; o vídeo foi o empurrão para começar.

## Contato

- [LinkedIn](https://www.linkedin.com/in/renan-cassiano-teixeira-64950b424/)
- [Meu perfil no GitHub](https://github.com/renanctdev)
