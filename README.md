# Mapa de viagem para casais, com tema de aranha 🕷️ · por Victor Venuto

Um mapa de celular em estilo pixel art para usar durante a viagem. Você coloca o roteiro, a hospedagem e os trajetos num único arquivo e publica em qualquer hospedagem de site estático.

**Projeto de fã, sem afiliação, patrocínio ou aprovação da Marvel ou da Disney.** A máscara e as teias foram desenhadas à mão em SVG. Nenhum material oficial é usado. Nomes e personagens pertencem aos seus donos.

## O que faz

- Mapa escuro, giratório com dois dedos, com botão para voltar ao norte.
- Você aparece como uma máscara com um feixe apontando para onde está virado (bússola do celular).
- GPS ao vivo e modo "seguir e girar".
- **GRAVAR** o caminho percorrido, **MARCAR** lugares e **VIAGEM** com o roteiro.
- Rotas a pé ou de carro desenhadas dentro do próprio mapa.
- Opção A (roteiro direto) e B (deixar as malas primeiro).
- Tutorial de metrô com os trajetos desenhados.

Os dados salvos (lugares marcados e trajeto gravado) ficam só no navegador do seu aparelho.

## Como personalizar

1. Faça um fork ou baixe o repositório.
2. Abra `config.js`. Ele vem com um exemplo fictício no Rio de Janeiro.
3. Troque `titulo`, `chave`, `cidade`, `pais`, `centro` e `zoom`.
4. Preencha `hospedagem` com nome, descrição e coordenadas.
5. Monte o `roteiro`: período, hora, nome, `tag` (`'c'` certeza, `'t'` talvez), `lat` e `lng`.
6. Ajuste os `atalhos`, as `linhas`, as `estacoes`, os `trajetos` e as `dicas`. Se a sua cidade não tem metrô, deixe `trajetos: []` e `estacoes: {}`.
7. Abra no computador para conferir:

```
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

### Cuidado com a privacidade

Tudo que está em `config.js` fica visível para quem tiver o link, e para sempre no histórico se o repositório for público. Evite endereço exato da hospedagem, datas e nomes completos em repositórios públicos. A página vem com `noindex`, mas isso não a protege.

## Assinatura e atribuição (obrigatória)

A assinatura **"feito por Victor Venuto"**, com link para [victorvenuto.com.br](https://victorvenuto.com.br), aparece no canto do mapa e no fim do painel VIAGEM. Quem usar, copiar ou adaptar o projeto **deve manter a assinatura visível** e o crédito ao autor. A licença é a **MIT com uma cláusula de atribuição** (ver `LICENSE` e `NOTICE`), portanto não é a MIT padrão.

## Como publicar

GPS e bússola **exigem HTTPS** (ou `localhost`).

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`.
- **Netlify:** arraste a pasta para o painel ou conecte o repositório.
- **Caddy ou nginx:** sirva a pasta como arquivos estáticos com HTTPS.

### Cabeçalhos recomendados

O `index.html` já traz uma Content-Security-Policy em `<meta>`. No seu servidor você pode enviar:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https://tile.openstreetmap.org https://unpkg.com; connect-src 'self' https://nominatim.openstreetmap.org https://router.project-osrm.org https://routing.openstreetmap.de; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
Permissions-Policy: geolocation=(self), camera=(), microphone=()
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

## No iPhone

- Abra o link direto no **Safari**, não no navegador de dentro de outro app.
- Toque no botão da mira e permita **Localização** e **Movimento e orientação**.
- Se a localização não for pedida: Ajustes → Privacidade → Serviços de Localização → Sites do Safari.

## Uso justo dos servidores públicos

O mapa usa os blocos do OpenStreetMap, a busca do Nominatim e as rotas do OSRM (`router.project-osrm.org` e `routing.openstreetmap.de`). São serviços gratuitos com limites e sem garantia, bons para uso pessoal. Leia as políticas: [blocos do mapa](https://operations.osmfoundation.org/policies/tiles/), [Nominatim](https://operations.osmfoundation.org/policies/nominatim/), [OSRM](https://github.com/Project-OSRM/osrm-backend/wiki/Api-usage-policy). Para uso em produção ou com muita gente, troque por um serviço próprio ou contratado.

## Créditos e licenças

- Mapa e dados © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright).
- [Leaflet](https://leafletjs.com/) (BSD-2-Clause).
- [leaflet-rotate](https://github.com/Raruto/leaflet-rotate) (GPL-3.0), carregado do unpkg e não incluído neste repositório. Se for redistribuir ou usar comercialmente, confira os termos dele.
- Fontes Pixelify Sans e Silkscreen (Google Fonts, OFL).
- O código deste repositório está sob a licença MIT com cláusula de atribuição (`LICENSE`).

## English

A mobile-first pixel-art travel map for couples, with a fan-made spider theme (not affiliated with Marvel or Disney, hand-drawn art only). Keeping the on-screen credit "feito por Victor Venuto" is required (MIT plus an attribution clause, see `LICENSE`). Edit `config.js` (it ships with a fictional example in Rio de Janeiro) and host the folder on any static HTTPS host. It offers live GPS, compass heading, map rotation, track recording, saved places and in-map walking or driving routes. The interface is in Portuguese. Public OpenStreetMap, Nominatim and OSRM servers have usage limits; use your own service in production.
