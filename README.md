# Escolhidas Nails Experience 2027

Landing page estática baseada no protótipo do Figma Make. A página pública usa HTML5, CSS3 e JavaScript puro; não precisa de Node.js, instalação ou compilação. O protótipo original permanece em `prototipo-figma/` para referência e não é necessário para executar a página.

## Estrutura

- `index.html`: conteúdo, metadados, imagens e links.
- `css/style.css`: estilos responsivos, variáveis de cores e tipografia.
- `js/main.js`: FAQ e animações de entrada.
- `assets/images/`: fotografias otimizadas em WebP e favicon.
- `.nojekyll`: mantém a publicação direta dos arquivos no GitHub Pages.
- `prototipo-figma/`: arquivos originais do protótipo, preservados para comparação.

## Execução local

Abra `index.html` em um navegador moderno. Para testar por HTTP, sirva a pasta com qualquer servidor estático já instalado, por exemplo `python -m http.server 8000`, e acesse `http://localhost:8000/`. Python é opcional e não é necessário para publicar ou usar a página. As fontes Google Fonts precisam de conexão; na ausência delas são usadas as alternativas definidas no CSS.

## Manutenção

Edite textos, datas, perguntas e respostas diretamente no `index.html`. Os controles do FAQ devem continuar associados aos painéis correspondentes pelo `aria-controls`, e cada painel deve ter um `id` único. O arquivo `js/main.js` gerencia o estado aberto e fechado; sem JavaScript, todas as respostas permanecem visíveis.

O formulário prepara uma mensagem para o WhatsApp comercial configurado na constante `WHATSAPP_COMERCIAL` de `js/main.js`, no formato DDI + DDD + número, apenas com dígitos. As opções dos campos de seleção estão reunidas em `FORM_OPTIONS` no mesmo arquivo. As faixas de faturamento são configuráveis e devem ser validadas pela equipe. O formulário não armazena as respostas na página: a interessada deve confirmar o envio no WhatsApp.

Para substituir uma fotografia, coloque o novo arquivo em `assets/images/`, atualize o `src` no HTML e mantenha `width` e `height` proporcionais às dimensões reais para reservar espaço. Ajuste o texto `alt` conforme a imagem: a fotografia de capa atual é decorativa; a imagem do local deve ter descrição adequada. Mantenha `fetchpriority="high"` na capa e `loading="lazy"` na imagem abaixo da primeira dobra. Antes de trocar imagens ou conteúdos identificados como provisórios, confirme o material oficial.

As cores e famílias tipográficas principais estão nas variáveis de `:root` em `css/style.css`. Ao atualizar a tipografia, confira os pesos carregados no link do Google Fonts em `index.html` e teste a página também com as fontes alternativas.

## Publicação no GitHub Pages

1. Envie os arquivos para o repositório por seu fluxo habitual; não há etapa de build.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, a branch desejada e a pasta `/ (root)`.
3. Aguarde o GitHub informar a URL e teste a página publicada. Os arquivos locais usam caminhos relativos para funcionar também em um subdiretório de projeto.

A publicação pela raiz disponibiliza também os arquivos preservados em `prototipo-figma/` como arquivos do repositório. Se isso não for desejado, use uma branch de publicação contendo apenas `index.html`, `css/`, `js/`, `assets/` e `.nojekyll`. Não é necessária compilação.

## Pendências antes da divulgação

- Os CTAs comerciais levam ao formulário em `#aplicacao`. Antes de divulgar, complete na Política de Privacidade o responsável pelo tratamento, o canal de privacidade e a data de publicação, e confirme que as práticas descritas correspondem à operação.
- A imagem de capa e a imagem arquitetônica são provisórias. Os depoimentos ainda são espaços reservados.
- Endereço, programação, certificado, alimentação, inscrição e condições comerciais permanecem sujeitos a confirmação, conforme o conteúdo existente.
- Os metadados incluem título, descrição e Open Graph básicos. Quando a URL pública e uma imagem de compartilhamento aprovada estiverem definidas, acrescente `canonical`, `og:url` e `og:image` com URLs absolutas; atualize também o cartão de compartilhamento, se necessário. Não há URL definitiva configurada atualmente.
- A indexação está permitida pela meta `robots`. Confirme essa decisão e revise textos e materiais comerciais antes de divulgar a página.
