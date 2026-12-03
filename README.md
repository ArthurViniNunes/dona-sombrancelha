# Dona Sobrancelha

Site estático em HTML, CSS e JavaScript. A pasta `public/` contém os arquivos editáveis e também é a versão pronta para hospedagem.

## Rodar no computador

Com o Node.js instalado, abra um terminal na pasta do projeto e execute:

```powershell
npm run dev
```

Abra [a prévia local](http://127.0.0.1:4173/). Atualize o navegador depois de salvar uma alteração. Para encerrar a prévia, pressione Ctrl+C. Use `npm run check` para conferir a sintaxe dos scripts.

## Onde editar

- `public/index.html` contém textos, procedimentos, links do WhatsApp e do Instagram, horário e links de rota.
- `public/estilo.css` define cores, tipografia e layout para celular e desktop.
- `public/site.js` controla os filtros e o botão de copiar o endereço. Se o estúdio mudar de local, atualize também o endereço nesse arquivo.
- `public/assets/` guarda fotos, fontes, o monograma DS do cabeçalho e a versão com fundo para o favicon. As duas versões seguem a composição do [site original no Canva](https://donasobrancelhaa.my.canva.site/link-dona-sobrancelha).

## Publicar

O site está publicado em [donasobrancelhaa.pages.dev](https://donasobrancelhaa.pages.dev/). O workflow **Publicar no Cloudflare Pages** envia a pasta `public/` ao projeto `donasobrancelhaa` a cada push na branch `main`. A pasta já contém o `index.html` e todos os arquivos necessários, sem etapa de build.

Confira o resultado na aba [Actions do GitHub](https://github.com/ArthurViniNunes/dona-sombrancelha/actions). Também é possível iniciar o workflow manualmente na `main`.

O fluxo usa os secrets `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` do repositório. O token deve ter permissão **Cloudflare Pages → Edit** na conta do projeto. Renove o token e atualize o secret antes do vencimento em 3 de dezembro de 2027. [Guia de integração contínua do Cloudflare Pages](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)

Se o domínio mudar, atualize `canonical`, `og:url` e `og:image` no `<head>` de `public/index.html`.
