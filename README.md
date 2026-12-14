# Radar

App local que encontra negócios de Uberlândia com presença online fraca, dá uma nota de 0 a 100 para cada um e prepara uma página de proposta para os de nota alta. Roda só no meu computador. A abordagem ao dono do negócio é sempre feita por mim, e o app não manda nenhuma mensagem. O código é privado. Este repositório mostra as telas e as decisões do projeto.

## Por que fiz

Eu estava procurando emprego e trabalhos como freelancer, e precisava de uma nova fonte de renda. Na mesma época vi um vídeo de um desenvolvedor de fora com um app parecido, para outro fim, e achei o design muito bonito e organizado. A ideia de juntar os negócios locais de Uberlândia e dar uma nota para cada um veio de mim. O vídeo foi o empurrão para começar.

## Vídeo

[Assista à demonstração (36 s)](video/radar-demonstracao.mp4)

## Telas

As telas abaixo usam dados de demonstração: negócios, CNPJs, notas e resultados são inventados. Por isso aparecem negócios fechados e valores, que não são os meus números reais (veja o status mais abaixo).

**Início:** o resumo do dia e os próximos passos.

![Tela Início do Radar com o funil e os próximos passos, com dados inventados](telas/01-inicio.png)

**Mapa:** os negócios de Uberlândia num raio de busca, coloridos pela etapa.

![Mapa de Uberlândia com os pontos dos negócios de demonstração e o resumo da área](telas/02-mapa.png)

**Funil:** os negócios em cada etapa, com a nota de 0 a 100.

![Tela Funil com a lista de negócios para decidir e suas notas](telas/03-funil.png)

**Propostas:** a ficha do negócio e a página de proposta dentro de um celular.

![Tela Propostas com a ficha de um negócio de demonstração e a página no celular](telas/04-proposta-celular.png)

**Resultados:** abordagens, reuniões e fechamentos, por nicho e por faixa de nota.

![Tela Resultados com números de demonstração](telas/05-resultados.png)

A foto de consultório na página de exemplo é ilustrativa, do Unsplash.

## Como funciona

1. **Importação.** Baixa a base aberta de CNPJ da Receita Federal e guarda só as empresas ativas de Uberlândia.
2. **Mapa.** Transforma cada endereço em coordenada e mostra os negócios no mapa, com busca por raio.
3. **Pesquisa.** Visita só a página inicial do site de cada negócio e procura site, Instagram (só o link), telefone e sinais de SEO. Respeita o `robots.txt` e faz uma requisição a cada 5 segundos por domínio.
4. **Nota.** Calcula de 0 a 100 com pesos que ficam num arquivo comentado, com o motivo de cada ponto. As avaliações do Google entram numa segunda fase, só para os melhores.
5. **Página de proposta.** Eu escolho quais negócios recebem página e aprovo cada passo.
6. **Publicação.** A página vai para o Cloudflare Pages, com `noindex`, e eu abordo o dono do negócio.
7. **Resultado.** Eu registro à mão se fechou, recusou ou não respondeu. Esses dados servem para ajustar nota e preço depois.

```
Tela (React) ──► Servidor local (Fastify) ──► SQLite
                      │
                      ├─ Receita Federal (base aberta de CNPJ)
                      ├─ Nominatim (endereço em coordenada)
                      ├─ Sites dos negócios (1 requisição a cada 5 s, com robots.txt)
                      ├─ Google Places (cota baixa, contada antes de cada chamada)
                      └─ Cloudflare Pages (publicação)
```

## Stack

TypeScript no servidor e na tela. Fastify, SQLite (`better-sqlite3`, SQL escrito à mão e sempre parametrizado), React, React Router, TanStack Query e MapLibre para o mapa. Zod valida tudo que entra, e Vitest roda os testes.

## Regras do projeto

Estas são regras que eu defini e que só eu posso mudar.

**Tudo local.** Servidor e tela escutam só em `127.0.0.1`, e os dados ficam no meu computador.

**Contato humano.** Não existe mensagem automática. O app prepara a página, mas quem fala com o dono do negócio sou eu.

**Respeito às fontes.** Se o site pede para não ser visitado, o app não visita. Se aparece CAPTCHA ou bloqueio, ele para em vez de tentar contornar. Redes sociais não são acessadas, só o link que o próprio negócio publica.

**Custo zero.** A única API paga é o Google Places, com cota baixa. O app conta cada chamada antes de fazê-la e para sozinho no limite definido.

**Dado do Google com validade.** Os termos do Google limitam o que posso guardar. O app guarda só uma faixa da avaliação (por exemplo "4,0 ou mais") e apaga esses dados depois de 30 dias.

**Cada etapa aprovada por mim.** O trabalho foi dividido em etapas, e eu aprovava uma antes de começar a próxima.

## Como o projeto está construído

Cada mudança de regra vira um arquivo curto com o contexto, a decisão e as alternativas descartadas. Hoje são 48. O commit só passa se formatação, lint, tipos e testes passarem, e há uma varredura de segredos no commit e outra no CI.

## Status

O Radar é recente: comecei a construir em 20 de novembro de 2026, e em menos de um mês ele saiu da ideia para um app que eu já uso. Nesse tempo vieram as nove etapas do plano (da importação dos dados até o registro de resultados), uma reforma inteira das telas e a medição de visitas das páginas publicadas, que me avisa no celular quando alguém abre uma proposta.

Agora estou começando as abordagens. Os primeiros contatos já aconteceram: um negócio não quis conversar, e uma academia que visitei pessoalmente segue em conversa. Ainda não fechei nenhum cliente.

## O que aprendi e o que faria diferente

Aprendi de onde vêm os dados públicos de empresas no Brasil: a base aberta de CNPJ da Receita Federal, como ela é organizada e como filtrar só o que interessa (empresas ativas de Uberlândia) de um download de uns 7 GB. Também aprendi a mostrar milhares de negócios num mapa de forma que dê para usar, transformando endereço em coordenada e colorindo cada ponto pela nota.

Hoje acho que o Radar chegou num ponto em que há pouco a melhorar. O que eu gostaria era de automatizar mais, por exemplo o envio de mensagens, mas a regra do projeto é que o contato é feito por mim.

## Como desenvolvi

Desenvolvi o Radar com ferramentas de IA para programação, como o Claude Code, num processo que eu conduzi do começo ao fim. Dividi o projeto em etapas, defini as regras que o app não pode quebrar, aprovava o plano de cada etapa antes de começar e testava o resultado antes de seguir para a próxima. Cada decisão ficou registrada no repositório. Também montei a coleção de referências de sites que serve de base para as páginas de cada nicho.

## Onde entra a IA no produto

Dentro do app, a busca, o filtro, a nota e o banco não usam IA: são regras fixas que dá para ler e testar. A IA entra em tarefas pontuais, como a auditoria de SEO de um site e a criação das páginas de proposta, e roda pelo Claude Code do meu computador, sem API paga. O pacote que vai para a IA não leva prints, telefones, e-mails nem nomes de sócios.

## Contato

- [LinkedIn](https://www.linkedin.com/in/renan-cassiano-teixeira-64950b424/)
- E-mail: renancteixeira19@gmail.com
- [Meu perfil no GitHub](https://github.com/renanctdev)
