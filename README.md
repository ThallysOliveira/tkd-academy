# TKD Academy
Projeto e organização didática: Thallys Oliveira.

## Publicação na Vercel
1. Extraia o ZIP e envie o conteúdo desta pasta para um repositório GitHub.
2. Na Vercel, escolha Add New > Project e importe o repositório.
3. Framework Preset: Other. Root Directory: pasta que contém index.html. Não configure comando de build nem instalação. Output Directory: raiz (.) se solicitado.
4. Deploy.

## Desenvolvimento local
Execute `python -m http.server 8000` nesta pasta e abra http://localhost:8000.

## Estrutura
index.html: interface; css/style.css: estilos; js/data.js: banco de questões e referências; js/quiz.js: simulados; js/platform.js: módulos e armazenamento local; assets/apostila.pdf: fonte original.

## Limites
Aplicação estática, sem autenticação, banco remoto, ranking coletivo ou painel administrativo. Notas e anotações ficam no localStorage do navegador; questões abertas são autoavaliadas. As referências externas foram herdadas da versão anterior, não revalidadas. Confira regras vigentes e autorização para redistribuir a apostila antes de publicar. O material não é oficial da CBTKD.

## Biblioteca de técnicas e Poomsae
A biblioteca WT/Kukkiwon usa os dados e diagramas do VisualTKD (bgovanlu, revisão 56f5a3d), com uso autorizado conforme informado por Thallys Oliveira. A navegação, os rótulos e as fichas para impressão foram adaptados para português. Os recursos em `visualtkd/` são servidos localmente e não exigem geração durante o deploy.
