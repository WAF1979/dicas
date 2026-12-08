/**
 * CENTRAL DE AJUDA & SOLUÇÃO DE ERROS - APP.JS
 * (FLUXO INTERATIVO ENTRE BOTÃO DESTACADO, MODAL DE MENU DE AJUDA COM BUSCA INTELIGENTE E MODAL DE SOLUÇÃO)
 */

// Captura imediata no topo do script para o evento PWA antes de qualquer processamento
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window._pwaDeferredPrompt = e;
  if (typeof deferredInstallPrompt !== 'undefined') {
    deferredInstallPrompt = e;
  }
  if (typeof updatePwaInstallButtonState === 'function') {
    updatePwaInstallButtonState();
  }
});

// 1. BASE DE DADOS DE ERROS & DIAGNÓSTICOS DO SISTEMA (EM ORDEM ALFABÉTICA)
const HELP_DATA = [
  {
    id: 'update-checklist',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Como verificar e atualizar o aplicativo',
    subtitle: 'Passos fundamentais para conferir a versão e instalar atualizações na loja',
    previewType: 'checklist-card',
    problemNotice: 'Grande parte das instabilidades temporárias são resolvidas ao garantir que o app está na versão mais recente.',
    // causes: [
    //   'Aplicativo utilizando uma versão antiga ou cache desatualizado.',
    //   'Novas correções de sistema ainda não aplicadas no seu smartphone.'
    // ],
    suggestions: [
      '**Verifique na loja:** Acesse a [Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343) e confira se há uma versão mais recente.',
      '**Atualize:** Se aparecer a opção "Atualizar", toque nela para instalar a versão mais recente.'
    ],
    showStoreBanner: false,
    tags: ['como verificar e atualizar o aplicativo', 'confira a versão', 'verifique na loja', 'atualize', 'versão', 'atualização', 'configurações', 'loja', 'google play', 'app store', 'início', 'checklist']
  },
  {
    id: 'app-fechando-perdendo-dados',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Aplicativo fechando ou perdendo dados',
    subtitle: 'Instabilidade, encerramento em segundo plano ou perda de progresso no celular',
    previewType: 'none',
    problemNotice: 'Recomendações de desempenho do aparelho para evitar que o celular encerre o aplicativo.',
    // causes: [
    //   'Pouca memória: ao abrir vários aplicativos, o celular pode fechar os que estão em segundo plano.',
    //   'Aplicativo parado por muito tempo: ao voltar para ele, pode ser necessário carregar a tela novamente.',
    //   'Internet instável: pode fazer o aplicativo perder a conexão.',
    //   'Aplicativo desatualizado: versões antigas podem apresentar falhas.'
    // ],
    suggestions: [
      'Evite manter muitos aplicativos abertos ao mesmo tempo.',
      'Manter o celular com espaço livre de memória e o aplicativo sempre atualizado na loja ([Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343)).',
      'Evite deixar o HotSales aberto em segundo plano por muito tempo.',
      'Sempre que possível, salve o pedido antes de sair ou trocar de tela.'
    ],
    showStoreBanner: false,
    tags: ['aplicativo fechando ou perdendo dados', 'aplicativo fechando', 'perdendo dados', 'fechando', 'perder dados', 'pouca memória', 'economia de bateria', 'segundo plano', 'internet instável', 'desatualizado', 'fechando sozinho', 'memória', 'salvar o trabalho']
  },
  {
    id: 'client-not-in-database',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Cliente não aparece na base',
    // subtitle: 'Procedimento quando um cliente cadastrado ou alterado não é localizado no app',
    previewType: 'none',
    problemNotice: 'Instruções sobre sincronização entre a nuvem, SAP e o HotSales.',
    // causes: [
    //   'Cliente com status "aguardando envio ERP", ainda não colocado na nova base.',
    //   'Alteração recente realizada primeiramente no sistema de gestão SAP.',
    //   'Cadastro ou alteração feita no momento de execução da carga de dados do HotSales.'
    // ],
    suggestions: [
      '**Cliente "aguardando envio ERP":** Após enviar o cliente para a nova base, basta atualizar o sistema para que ele apareça.',
      '**Alterações feitas no SAP:** Podem levar até 2 horas para refletir no HotSales.',
      '**Cargas em Execução:** Se a alteração ocorrer durante uma carga ativa, ela poderá ser processada somente na próxima. Nesse caso, aguarde a próxima atualização.',
      '**Digitação incorreta:** Verifique se o código, nome ou CPF/CNPJ estão sendo digitados corretamente.[Veja Como pesquisar um cliente](https://www.youtube-nocookie.com/embed/b6-J0XeJILw?autoplay=1&rel=0)'
    ],
    showStoreBanner: false,
    tags: ['cliente não aparece na base', 'cliente não aparece', 'aguardando envio erp', 'sap', 'carga', 'nuvem', 'atualizar sistema', 'esperar 2 horas', 'integração']
  },
  {
    id: 'consumo-pedido-nao-aparece',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Não aparece consumo de compra',
    subtitle: 'Divergência ou ausência no histórico de compras do cliente',
    previewType: 'none',
    problemNotice: 'Orientações sobre o limite de tempo do histórico de compras e status de clientes novos.',
    // causes: [
    //   'O período da última compra pode ter ultrapassado o tempo limite do sistema.',
    //   // 'O histórico de compra fica disponível no aplicativo por um ano.',
    //   // 'O histórico de compra fica disponível na web por dois anos.',
    //   'Cliente aguardando envio ERP.'
    // ],
    suggestions: [
      '**Caso a última compra esteja dentro de dois anos da data atual:** Se estiver consultando o consumo pelo aplicativo, acesse o sistema pela web, lembrando que no aplicativo o consumo é limitado em 1 ano, na web 2 anos. [Site HotSales](https://webunifort.hotsales.com.br/#/login)',
      '**Cliente novo com status (aguardando envio ERP):** Não mostrará consumo, porque ainda não houve venda registrada.'
    ],
    showStoreBanner: false,
    tags: ['consumo - histórico de compra', 'consumo histórico de compra', 'consumo', 'histórico de compra', 'não aparecendo consumo', 'pedido', 'última compra', 'um ano', 'dois anos', 'aguardando envio erp', 'cliente novo', 'venda', 'web']
  },
  {
    id: 'slow-data-update',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Tela parada em Validando produtos e preços.',
    subtitle: 'Validação de produtos e preços travada ou demorada na tela',
    previewType: 'loading-preview',
    previewText: 'Validando produtos e atualizando preços..',
    problemNotice: 'Esse problema está geralmente relacionado à oscilação da conexão local de internet.',
    // causes: [
    //   'Instabilidade no sinal do Wi-Fi ou oscilação da rede móvel (4G/5G).',
    //   'Lentidão temporária no envio e recebimento de pacotes de dados.'
    // ],
    suggestions: [
      'Verifique a qualidade da sua **conexão local de internet**.',
      'Caso seja possível, **teste conectar em outra rede** (ex: trocar do Wi-Fi para dados móveis).',
      'Aguarde alguns segundos e torne a tentar o carregamento.',
      'Em caso de urgência, acesse. [Site HotSales](https://webunifort.hotsales.com.br/#/login),  **Atenção**: o sinal fraco também afeta o acesso pelo site. Em regiões com instabilidade, deixe o aplicativo no modo offline antes de sair.'
    ],
    showStoreBanner: false,
    tags: ['demora na atualização de dados', 'demora', 'carregando', 'validando produtos', 'atualizando preços', 'lento', 'conexão local', 'internet', 'wi-fi', 'validando', 'urgência', 'versão web', 'web']
  },
  {
    id: 'pdf-opening-same-file',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Arquivo PDF abre sempre com o mesmo nome',
    // subtitle: 'Procedimento quando o e-mail recebe um PDF novo mas ao abrir exibe o arquivo anterior',
    previewType: 'none',
    problemNotice: 'Recomendações para resolver arquivos PDF abrindo cópias em cache.',
    // causes: [
    //   'Visualizador abrindo a cópia em cache temporário do navegador ou do aplicativo de e-mail.',
    //   'Arquivos com o mesmo nome sobrescrevendo a exibição no dispositivo.'
    // ],
    suggestions: [
      '**Baixe o PDF para o dispositivo:** Evite apenas visualizar o arquivo pelo e-mail. Faça o download antes de abri-lo.',
      '**Renomeie o arquivo**: Se já existir um PDF com o mesmo nome, salve o novo arquivo com outro nome, por exemplo: documento_v2.pdf.',
      '**Se continuar abrindo o arquivo antigo:** Exclua ou renomeie o arquivo anterior e tente baixar o PDF novamente.'
    ],
    showStoreBanner: false,
    tags: ['e-mail abre sempre o mesmo arquivo pdf antigo', 'pdf', 'abrindo o mesmo', 'arquivo anterior', 'pdf antigo', 'baixar pdf', 'cache do navegador', 'mesmo arquivo', 'anexo']
  },
  {
    id: 'client-already-registered',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Erro - Cliente já está cadastrado',
    subtitle: 'Alerta "Cliente [Nome] já está cadastrado sob o CNPJ..." ao tentar cadastrar',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Cliente XXXXXXX XXXXX XXXX já está cadastrado sob o CNPJ 99999999999 e IE 888888888. Caso não esteja identificando o cliente, entre em contato com o administrador para que o mesmo vincule o cliente ao seu usuário.',
    problemNotice: 'Pesquisa sendo realizada no local errado (provavelmente clicando em "Novo Cliente" e digitando o CNPJ de um cliente já existente).',
    // causes: [
    //   'Tentativa de cadastrar um novo registro para um cliente que já existe no banco de dados do sistema.',
    //   'O cliente já está cadastrado no sistema, e está usando o campo novo cliente para pesquisar.',
    //   'Cliente já existe e pode estar em outra base de RCA.'
    // ],
    suggestions: [
      '**Não clique em Novo Cliente para pesquisar.**',
      'Acesse a tela de Clientes, vá até a **barra de pesquisa** e digite o **Nome**, **CNPJ/CPF** ou **Código do cliente**. [Veja Como pesquisar um cliente](https://www.youtube-nocookie.com/embed/b6-J0XeJILw?autoplay=1&rel=0) ',
      'Você também pode utilizar a opção de **Busca Avançada** para localizar a empresa.',
      'Tentando cadastrar um cliente que pode estar na base de outro RCA, **solicite ao setor de atendimento para verificar**.'
    ],
    showStoreBanner: false,
    tags: ['erro - cliente já está cadastrado', 'cliente já está cadastrado', 'novo cliente', 'cnpj', 'cpf', 'código', 'busca avançada', 'rca', 'outra base', 'vincular', 'administrador', 'cadastrado', 'pesquisar','pesquisa','buscar','consultar']
  },
  {
    id: 'receita-federal-cnpj-indisponivel',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Erro - Consulta de CNPJ na Receita Federal indisponível',
    subtitle: 'Mensagem ao clicar no botão "Rec. Federal" durante o cadastro de cliente',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'A consulta de CNPJ na Receita Federal está indisponível no momento. Tente novamente em alguns instantes ou preencha os dados manualmente.',
    problemNotice: 'Ao clicar no botão "Rec. Federal" para buscar os dados automaticamente pelo CNPJ, o serviço da Receita Federal pode estar temporariamente indisponível e exibir este erro.',
    suggestions: [
      'Clique em **Fechar** na mensagem de erro.',
      '**Preencha os dados manualmente:** O sistema permite que o cadastro do cliente seja digitado manualmente, sem depender do botão **Rec. Federal**.',
      '**Preencha todos os campos obrigatórios:** Digite manualmente todos os campos sinalizados com **asterisco (&#42;)**.',
      'Após preencher todos os campos obrigatórios, clique em **Salvar** para concluir o cadastro.'
    ],
    showStoreBanner: false,
    tags: ['erro - consulta de cnpj na receita federal indisponível', 'consulta de cnpj na receita federal', 'receita federal', 'rec.federal', 'rec federal', 'botão rec.federal', 'cnpj', 'indisponível', 'preencha os dados manualmente', 'digitar manualmente', 'manualmente', 'campos obrigatórios', 'asterisco', 'cadastro', 'novo cliente', 'salvar', 'erro']
  },
  {
    id: 'permission-error',
    category: 'login',
    categoryLabel: 'Login & Permissão',
    badgeClass: 'badge-login',
    title: 'Erro "Você não tem permissão"',
    subtitle: 'Acesso bloqueado ao tentar realizar uma função no sistema',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Você não tem permissão para essa atividade.',
    problemNotice: 'Pode ser provocado por letras maiúsculas no e-mail ou endereço da web errado.',
    // causes: [
    //   'E-mail digitado com letras maiúsculas no momento do login.',
    //   'Endereço da web incorreto.'
    // ],
    suggestions: [
      'Certifique-se de que o e-mail foi digitado totalmente em **letras minúsculas**.',
      'Verifique o endereço do site: [Site HotSales](https://webunifort.hotsales.com.br/#/login)',
      'Se o erro persistir, entre em contato com o atendimento/comercial, para verificação do cadastro.'
    ],
    showStoreBanner: false,
    tags: ['erro "você não tem permissão"', 'erro de permissão', 'permissão', 'atividade', 'não tem permissão', 'bloqueado', 'maiúsculas', 'webunifort', 'cadastro', 'sem permissão']
  },
  {
    id: 'erro-versao-app-inferior',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Erro ao criar o pedido - Versão App inferior à requerida',
    subtitle: 'Necessário atualizar o aplicativo HotSales para continuar emitindo pedidos',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Erro ao criar o pedido. Versão App inferior a requerida, faça a atualização do app para que possa emitir pedidos!.',
    problemNotice: 'O aplicativo está em uma versão desatualizada. É necessário atualizar o aplicativo para a versão mais recente para continuar com o pedido.',
    suggestions: [
      'Toque em **Fechar** na mensagem de erro.',
      '**Atualize o aplicativo:** Acesse a loja de apps ([Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343)) e clique em **Atualizar** para instalar a versão mais recente do HotSales.',
      'Após finalizar a atualização, **abra o aplicativo novamente** e continue emitindo o pedido normalmente.'
    ],
    showStoreBanner: true,
    tags: ['erro ao criar o pedido', 'versão app inferior a requerida', 'versao app inferior', 'versão inferior', 'requerida', 'faça a atualização do app', 'atualizar aplicativo', 'atualizar o aplicativo', 'emitir pedidos', 'criar pedido', 'continuar com o pedido', 'desatualizado', 'play store', 'app store', 'erro']
  },
  {
    id: 'db-download-error',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Erro ao fazer o download do banco de dados',
    // subtitle: 'Mensagem "Erro ao fazer o download do banco de dados... ENOSPC (No space left on device)"',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Erro ao fazer o download do banco de dados. {"code":3, "source":"https://storage.googleapis.com/...", "exception":"write failed: ENOSPC (No space left on device)"}',
    problemNotice: 'Verificar a internet e conexão no local de atuação. Pode ser provocado por oscilação de rede.',
    // causes: [
    //   'Instabilidade ou oscilação de internet no local de atuação durante o download do banco de dados.',
    //   'Acúmulo de cache e dados temporários nas configurações do celular.'
    // ],
    suggestions: [
      '**Fechar o aplicativo e abrir novamente.**',
      '**Verificar versão do aplicativo**, se necessário atualizar na loja de apps [Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343).',
       '**Desinstala e instala o aplicativo novamente.Esse procedimento ajuda a limpar os arquivos temporários e corrigir possíveis falhas no funcionamento do aplicativo.',
      '**Limpeza de cache e dados**, nas configurações do aparelho (liberando espaço na memória interna) ([Como fazer a limpeza de cache](#cache-cleanup-guide)).'
    ],
    showStoreBanner: true,
    tags: ['erro ao fazer o download do banco de dados', 'download do banco de dados', 'banco de dados', 'enospc', 'no space left on device', 'memória', 'espaço', 'limpeza de cache', 'erro ao fazer o download', 'banco']
  },
  {
    id: 'login-system-error',
    category: 'login',
    categoryLabel: 'Login & Permissão',
    badgeClass: 'badge-login',
    title: 'Usuário ou senha inválidos',
    subtitle: 'Alerta "Usuário ou senha inválidos" ao tentar entrar',
    previewType: 'login-alert-preview',
    alertMessage: 'Usuário ou senha inválidos',
    problemNotice: 'Falha na verificação da senha/e-mail ou link web incorreto.',
    // causes: [
    //   'E-mail ou senha digitados incorretamente (atenção a letras maiúsculas/minúsculas).',
    //   'Endereço da web digitado incorretamente no navegador.'
    // ],
    suggestions: [
      'Confirme se o **e-mail e a senha** foram digitados corretamente.',
      'Caso tenha esquecido a senha, clique em **"Esqueci minha senha"** para receber o e-mail de recuperação no seu e-mail.',
      'Endereço correto do site : [Site HotSales](https://webunifort.hotsales.com.br/#/login)',
      'Se a mensagem persistir, entre em contato com o atendimento/comercial, para verificar seu cadastro.'      
    ],
    showStoreBanner: false,
    tags: ['erro ao logar no sistema', 'erro ao logar', 'usuário ou senha inválidos', 'login', 'senha', 'esqueci minha senha', 'esqueci a senha', 'autenticação', 'inválidos']
  },
  {
    id: 'sync-login-error',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Erro ao sincronizar',
    // subtitle: 'Mensagem "Erro ao sincronizar, tente fazer o login novamente..."',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Erro ao sincronizar, tente fazer o login novamente, e se persistir o erro entre em contato com dev_ops@hotsales.com.br.',
    problemNotice: 'Conexão no local de atuação.',
    // causes: [
    //   'Oscilação ou instabilidade na conexão de internet no local de atuação.',
    //   'Sessão de login expirada durante a tentativa de sincronizar.',
    //   'Acúmulo de arquivos temporários de cache no dispositivo.'
    // ],
    suggestions: [
      '**Fechar o aplicativo e abrir novamente.**',
      '**Verificar versão do aplicativo**, se necessário atualizar na loja de apps [Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343).',
      '**Desinstala e instala o aplicativo novamente.Esse procedimento ajuda a limpar os arquivos temporários e corrigir possíveis falhas no funcionamento do aplicativo.',
      '**Limpeza de cache e dados**, nas configurações do aparelho ([Como fazer a limpeza de cache](#cache-cleanup-guide)).',
      'Em caso de urgência, acesse. [Site HotSales](https://webunifort.hotsales.com.br/#/login),  **Atenção**: o sinal fraco também afeta o acesso pelo site. Em regiões com instabilidade, deixe o aplicativo no modo offline antes de sair.'
    ],
    showStoreBanner: true,
    tags: ['erro ao sincronizar', 'sincronizar', 'login novamente', 'sincronização', 'limpeza de cache', 'conexão', 'tentar login']
  },
  {
    id: 'force-resync',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Fazer uma re-sincronização',
    // subtitle: 'Procedimento para forçar a atualização completa dos dados do aplicativo',
    previewType: 'none',
    problemNotice: 'Recomendado quando os dados do aplicativo precisam ser atualizados manualmente com o servidor.',
    // causes: [
    //   'Divergência entre as informações exibidas no app e no sistema web.'
    // ],
    suggestions: [
      'No aplicativo, acesse: **Configurações** > **Sincronização** > **Forçar re-sincronização**.',
      'Aguarde a conclusão da re-sincronização (este procedimento pode levar de 20 a 30 minutos para ser concluído).',
      'Em caso de urgência, acesse. [Site HotSales](https://webunifort.hotsales.com.br/#/login),  **Atenção**: o sinal fraco também afeta o acesso pelo site. Em regiões com instabilidade, deixe o aplicativo no modo offline antes de sair.'
    ],
    showStoreBanner: false,
    tags: ['fazer uma re-sincronização', 're-sincronização', 'resincronizacao', 'sincronização', 'forçar', 'configurações', 'sincronizar', 'dados', 'urgência', 'web']
  },
  {
    id: 'transportadora-missing',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Erro - Transportador não encontrado',
    subtitle: 'Alerta "Transportador não encontrado" na montagem do pedido',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Transportador não encontrado',
    problemNotice: 'Geralmente provocado por centro de faturamento divergente ou não tem cadastrado o frete para a região.',
    // causes: [
    //   'Centro de faturamento selecionado de forma incorreta no pedido.',
    //   'Ausência de condição de frete cadastrada no sistema para a região do cliente.'
    // ],
    suggestions: [
      '**Verificar a escolha do centro de faturamento**, no momento da criação do pedido.',
      '**Informe o cliente** para o atendimento verificar com o setor de transportes, se existe condição de frete para a região do cliente.'
    ],
    showStoreBanner: false,
    tags: ['frete - não aparece transportadora', 'frete', 'transportadora', 'não aparece transportadora', 'transportador não encontrado', 'transportador nao encontrado', 'centro de faturamento', 'fornecedor', 'região', 'cliente', 'transporte', 'erro transportador']
  },
  {
    id: 'cache-cleanup-guide',
    category: 'checklist',
    categoryLabel: 'Checklist Inicial',
    badgeClass: 'badge-checklist',
    title: 'Limpeza de cache e dados do app',
    subtitle: 'Como limpar os dados temporários do aplicativo HotSales no Android',
    previewType: 'none',
    problemNotice: 'Procedimento recomendado para corrigir falhas de download do banco de dados ou travamentos frequentes.',
    // causes: [
    //   'Dados temporários corrompidos armazenados no smartphone.',
    //   'Falta de memória ou espaço interno no celular.'
    // ],
    suggestions: [
      'No seu celular Android, acesse as **Configurações** gerais.',
      'Vá na opção **Aplicativos** (ou *Gerenciador de Aplicações*).',
      'Procure e selecione o aplicativo **HotSales**.',
      'Clique em **Armazenamento** > toque na opção **Limpar Cache** e confirme.',
      '*(Opcional)* Se o erro persistir, toque em **Limpar Dados** (atenção: será necessário fazer o login no aplicativo novamente).'
    ],
    youtubeVideoUrl: 'https://youtu.be/HvAo73OVPlY',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/HvAo73OVPlY?autoplay=1&rel=0',
    showStoreBanner: true,
    tags: ['limpeza de cache e dados do app', 'limpeza de cache', 'limpar cache', 'limpar dados', 'armazenamento', 'configurações do celular', 'android', 'corrompido', 'travando', 'youtube', 'vídeo']
  },
  {
    id:'nao-aparece-produtos',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Produto não aparece',
    subtitle: 'Classificação',
    previewType: 'none',
    problemNotice: 'Geralmente causado por produto com troca de classificação.',
    // causes: [
    //   'Aplicativo desatualizado.',
    //   'Classificação do produto alterada',
    //   'Filtro ativo'
    // ],
    suggestions: [
      'Verifique se existe algum **filtro ou busca** ativo na parte superior e limpe a pesquisa.',
      'Solicite ao atendente, que verifique com o setor de Compras, sobre a classificação do produto.',
      'Verifique a versão do aplicativo: [Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343).'
    ],
    showStoreBanner: false,
    tags: ['não aparece os produtos na montagem do pedido', 'não aparece os produtos', 'produtos', 'sem produtos', 'lista em branco', 'pedido', 'filtro', 'marca', 'tabela de preços']
  },
  {
    id: 'nao-consigo-acessar-site-empresa',
    category: 'login',
    categoryLabel: 'Login & Permissão',
    badgeClass: 'badge-login',
    title: 'Não consigo acessar o site da empresa',
    subtitle: 'Dificuldade de acesso à plataforma web webunifort.hotsales.com.br',
    previewType: 'none',
    problemNotice: 'Orientações para validar a URL oficial de login e conexões de rede.',
    // causes: [
    //   'Endereço web digitado incorreto.',
    //   'Cache do navegador.',
    //   'Sinal de internet.'
    // ],
    suggestions: [
      'Certifique-se de usar a URL oficial, correta: [Site HotSales](https://webunifort.hotsales.com.br/#/login)',
      'Teste abrir o link usando a rede 4G/5G do seu celular.',
      'Limpe o cache do seu navegador de internet.'
    ],
    showStoreBanner: false,
    tags: ['não consigo acessar o site da empresa', 'não consigo acessar o site', 'site da empresa', 'webunifort', 'site', 'login web', 'link', 'acessar site', 'navegador', 'url']
  },
  {
    id: 'voce-foi-desconectado',
    category: 'login',
    categoryLabel: 'Login & Permissão',
    badgeClass: 'badge-login',
    title: 'Você foi desconectado',
    subtitle: 'Mensagem "Você foi desconectado. É necessário logar novamente..."',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Você foi desconectado. É necessário logar novamente. Para evitar que ocorra novamente, faça login diariamente',
    problemNotice: 'Procedimento a ser realizado: basta fechar a tela de erro e acessar novamente o sistema.',
    // causes: [
    //   'Sessão expirada por inatividade ou período de conexão excedido.',
    //   'Falta de login diário para renovar a autenticação no aplicativo.'
    // ],
    suggestions: [
      'Toque no botão **Fechar** na tela de erro.',
      '**Acesse novamente o sistema:** digite seu usuário e senha para realizar um novo login.',
      '**Dica importante:** para evitar que o erro ocorra novamente, faça login diariamente no aplicativo.'
    ],
    showStoreBanner: false,
    tags: ['você foi desconectado', 'voce foi desconectado', 'desconectado', 'é necessário logar novamente', 'logar novamente', 'login diariamente', 'fazer login diariamente', 'sessão expirada', 'login', 'autenticação', 'fechar', 'erro']
  },
  {
    id: 'como-baixar-nota-fiscal-e-boletos',
    category: 'dica',
    categoryLabel: '💡 Dica',
    badgeClass: 'badge-dica',
    title: 'Como baixar Nota Fiscal e Boletos',
    subtitle: 'Os arquivos de NFe e Boleto ficam disponíveis para download somente a partir do dia seguinte à emissão.',
    previewType: 'nfe-boleto-preview',
    problemNotice: 'Dica de utilização do sistema das funcionalidades de emissão de DANFE e boleto.',
    // causes: [],
    // suggestions: [
    //   '**📄 Para baixar a Nota Fiscal:** Acesse **Pesquisar Pedido**> No filtro defina > Notas Emitidas > Localize o pedido desejado, e clique no ícone de emitir DANFE.',
    //   '**🧾 Para baixar o Boleto :** Acesse a opção na barra lateral > ***Títulos dos Clientes*** > Utilize os filtros para localizar os títulos desejados. **Use o filtro para consultar e baixar boletos vencidos ou a vencer**',
    //   '**Importante:** Oriente o cliente a realizar o cadastro no site da empresa para ter acesso aos documentos disponíveis.'  
    // ],          
    showStoreBanner: false,
    tags: ['como baixar nota fiscal e boletos', 'dica', 'nota fiscal', 'boletos', 'boleto', 'nfe', 'danfe', 'xml', 'baixar nota fiscal', 'baixar boleto', 'pesquisar pedido', 'notas emitidas', 'títulos dos clientes', 'titulos dos clientes', 'vencidos', 'a vencer', 'download', 'financeiro']
  },
   {
     id: 'Orçamento',
     category: 'dica',
     categoryLabel: '💡 Dica',
     badgeClass: 'badge-dica',
     title: 'Orçamento não localizado na base',
    //  subtitle: 'Orçamento não localizado',
     previewType: 'none',
     problemNotice: 'Problema na busca de um orçamento.',
    //  causes: [
    //    'Periodo limite expirado, 30 dias.',
    //     'Erro na digitação dos dados do cliente, no campo de pesquisa.'
    //  ],
     suggestions: [
       '**Importante**: O orçamento permanece disponível na base por 30 dias. Após esse período, ele é excluído automaticamente pelo sistema.*** Caso ainda seja necessário, será preciso criar um novo***.',
       '**Atenção**, verifique se não clicou em ***Gerar Pedido***.',
       'Verifique se os dados do cliente, foram digitados corretamente na pesquisa.'
     ],
     showStoreBanner: false,
     tags: ['Orçamento', 'orçametno', 'Periodo Orçamento', 'periodo orçamento', 'orcamento', 'eliminado', '30 dias']
   },
  {
    id: 'erro-na-operacao-administrador',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Ocorreu um erro na operação',
    subtitle: 'Mensagem "Ocorreu um erro na operação. Entre em contato com o Administrador."',
    previewType: 'dark-alert-preview',
    alertTitle: 'Erro',
    alertMessage: 'Ocorreu um erro na operação. Entre em contato com o Administrador.',
    problemNotice: 'Instabilidade de conexão, cache acumulado ou necessidade de sincronização durante a operação.',
    // causes: [
    //   'Oscilação momentânea ou queda na conexão com a internet (Wi-Fi ou dados móveis).',
    //   'Acúmulo de arquivos temporários e cache no aplicativo.',
    //   'Versão do aplicativo desatualizada no dispositivo.'
    // ],
    suggestions: [
      '**Verificar a conexão com a internet:** certifique-se de que a rede Wi-Fi ou dados móveis (4G/5G) esteja ativa e estável.',
      '**Fechar o aplicativo e abrir novamente.**',
      '**Necessidade de atualizar:** acesse a loja e verifique se há atualizações disponíveis para o aplicativo ([Play Store](https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share) ou [App Store](https://apps.apple.com/br/app/hotsales/id1413947343)).',
      '**Limpar cache e dados:** realize o procedimento de limpeza nas configurações do aparelho ([Como fazer a limpeza de cache](#cache-cleanup-guide)).',
      'Em caso de urgência, acesse. [Site HotSales](https://webunifort.hotsales.com.br/#/login),  **Atenção**: o sinal fraco também afeta o acesso pelo site. Em regiões com instabilidade, deixe o aplicativo no modo offline antes de sair.'
    ],
    showStoreBanner: true,
    tags: ['ocorreu um erro na operação', 'ocorreu um erro', 'erro na operacao', 'entre em contato com o administrador', 'administrador', 'conexão', 'internet', 'atualizar', 'play store', 'app store', 'limpar cache', 'urgência', 'web', 'erro']
  },
  {
    id: 'status-hotsales-aguardando-envio-erp',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Status HotSales: Erro ERP',
    // subtitle: 'Situação do pedido com status "Erro ERP" ou "Aguardando envio ERP"',
    previewType: 'order-status-preview',
    problemNotice: 'Pedido retido para análise .',
    // causes: [
    //   'Cliente pode estar com alguma situação irregular que precisa ser analisada pelo setor responsável.'
    // ],
    suggestions: [
      '**Aguardar a analise** realizada pelo setor responsavel.',
      '**Entrar em contato com o atendimento** para saber mais sobre a situação do pedido.'
    ],
    showStoreBanner: false,
  },
  {
    id: 'conexao-modo-aviao-sinal-fraco',
    category: 'conexao',
    categoryLabel: 'Conexão & Dados',
    badgeClass: 'badge-conexao',
    title: 'Aplicativo não está funcionando (Modo Avião ou Internet Fraca)',
    subtitle: 'Verifique se o aparelho está no modo avião ou com dados móveis / Wi-Fi instáveis',
    previewType: 'airplane-signal-preview',
    problemNotice: 'Quando o aparelho está no Modo Avião ou com sinal de internet fraco/instável, o aplicativo perde a comunicação com o servidor e as funcionalidades deixam de responder.',
    // causes: [
    //   'Aparelho configurado no Modo Avião (ícone de avião ✈️ ativo na barra superior do celular).',
    //   'Dados móveis (3G/4G/H+) com sinal fraco ou sem pacote de dados disponível.',
    //   'Wi-Fi conectado sem acesso à internet ou com oscilação na rede.'
    // ],
    suggestions: [
      '**Desative o Modo Avião:** Acesse a barra de notificações do celular ou as configurações e desligue o Modo Avião (✈️) para restabelecer a rede.',
      '**Verifique a internet:** Certifique-se de que os Dados Móveis (4G/5G) ou Wi-Fi estão ativos com sinal estável.',
      '**Aguarde a reconexão:** Após sair do Modo Avião, aguarde alguns segundos até que o sinal de rede se estabilize e acesse novamente o sistema.',
      'Em caso de urgência, acesse. [Site HotSales](https://webunifort.hotsales.com.br/#/login),  **Atenção**: o sinal fraco também afeta o acesso pelo site. Em regiões com instabilidade, deixe o aplicativo no modo offline antes de sair.'
    ],
    showStoreBanner: false,
    tags: ['aplicativo nao esta funcionando', 'modo avião', 'modo aviao', 'dados moveis com internet fraca', 'internet fraca', 'sem internet', 'sinal fraco', 'conexão', 'dados móveis', 'wi-fi', '3g', '4g', 'h+', 'avião', 'desconectar', 'não funciona', 'offline']
  },
  {
    id: 'link-errado-empresa-filial',
    category: 'login',
    categoryLabel: 'Login & Permissão',
    badgeClass: 'badge-login',
    title: 'Nenhuma Empresa vinculada ao seu usuário',
    subtitle: 'Aviso ao tentar acessar o sistema por um link ou endereço incorreto',
    previewType: 'info-alert-preview',
    alertTitle: 'Informações',
    alertMessage: 'Nenhuma Empresa vinculada ao seu usuário.',
    problemNotice: 'O link que está tentando acessar não é o mesmo utilizado para a sua base ou empresa.',
    // causes: [
    //   'Tentativa de acesso por um link genérico, desatualizado ou de outro ambiente/empresa.',
    //   'O endereço web digitado no navegador não corresponde à base oficial do HotSales.'
    // ],
    suggestions: [
      '**Acesse pelo link correto:** [Site HotSales](https://webunifort.hotsales.com.br/#/login)',
      '**Salve nos favoritos:** Certifique-se de salvar o link correto nos favoritos do seu navegador para evitar acessar links antigos.',
    ],
    showStoreBanner: false,
    tags: ['link errado', 'link que esta tentando acessar nao e o mesmo', 'nenhuma empresa/filial vinculada ao seu usuário', 'nenhuma empresa', 'nenhuma filial', 'empresa/filial', 'informações', 'link correto', 'acesso web', 'login', 'filial', 'hotsales web']
  }
];

// BASE DE VÍDEOS TUTORIAIS ORGANIZADOS POR CATEGORIA (HOTSALES, MARKETING, LOGÍSTICA, CRÉDITO, INSTITUCIONAL)
const VIDEOS_DATA = [
  {
    id: 'video-uso-do-hotsales',
    videoCategory: 'hotsales',
    categoryLabel: 'HotSales',
    title: 'Uso do HotSales',
    description: 'Instruções gerais sobre o uso e funcionalidades do aplicativo HotSales.',
    youtubeVideoUrl: 'https://youtu.be/Ki_7Dl3bs1k',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/Ki_7Dl3bs1k?autoplay=1&rel=0',
    thumbnail: 'https://img.youtube.com/vi/Ki_7Dl3bs1k/mqdefault.jpg',
    hasEad: true, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScrpnZcYeoqneALzgchmRkRKZ63zwPeAB8vyyxct1oF-RaYjw/viewform?usp=header',
    tags: ['uso do hotsales', 'uso hotsales', 'hotsales', 'como usar', 'tutorial', 'treinamento', 'aplicativo']
  },
  {
    id: 'video-Recomendados-hotsales',
    videoCategory: 'hotsales',
    categoryLabel: 'HotSales',
    title: 'Produtos Recomendados',
    description: 'Instruções sobre o botão e funcionalidades de produtos recomendados.',
    youtubeVideoUrl: 'https://youtu.be/ECnrYHxHtkA',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/ECnrYHxHtkA?autoplay=1&rel=0',
    thumbnail: 'https://img.youtube.com/vi/ECnrYHxHtkA/mqdefault.jpg',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['recomendados', 'produtos recomendados', 'hotsales', 'sugestão', 'tutorial']
  },
  {
    id: 'video-Consumo-hotsales',
    videoCategory: 'hotsales',
    categoryLabel: 'HotSales',
    title: 'Consumo do produto',
    description: 'Instruções sobre a consulta de consumo de produtos pelo aplicativo.',
    youtubeVideoUrl: 'https://youtu.be/FebtZcjDpQk',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/FebtZcjDpQk?autoplay=1&rel=0',
    thumbnail: 'https://img.youtube.com/vi/FebtZcjDpQk/mqdefault.jpg',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['consumo', 'consumo do produto', 'histórico de compra', 'hotsales', 'tutorial']
  },
  {
    id: 'video-substituto-hotsales',
    videoCategory: 'hotsales',
    categoryLabel: 'HotSales',
    title: 'Produtos Substituto',
    description: 'Instruções sobre como consultar e selecionar produtos substitutos.',
    youtubeVideoUrl: 'https://youtu.be/sCa-4PLSYXc',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/sCa-4PLSYXc?autoplay=1&rel=0',
    thumbnail: 'https://img.youtube.com/vi/sCa-4PLSYXc/mqdefault.jpg',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['substituto', 'produtos substituto', 'troca de produto', 'hotsales', 'tutorial']
  },
  {
    id: 'video-relacionados-hotsales',
    videoCategory: 'hotsales',
    categoryLabel: 'HotSales',
    title: 'Produtos Relacionados',
    description: 'Instruções práticas sobre o botão de produtos relacionados.',
    youtubeVideoUrl: 'https://youtu.be/B-zmvMXfNps',
    youtubeVideoEmbed: 'https://www.youtube-nocookie.com/embed/B-zmvMXfNps?autoplay=1&rel=0',
    thumbnail: 'https://img.youtube.com/vi/B-zmvMXfNps/mqdefault.jpg',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['relacionados', 'produtos relacionados', 'venda cruzada', 'hotsales', 'tutorial']
  },
  {
    id: 'video-marketing',
    videoCategory: 'marketing',
    categoryLabel: 'Marketing',
    title: 'Marketing UniFort',
    description: 'Vídeo institucional com diretrizes e orientações de Marketing.',
    youtubeVideoUrl: 'https://drive.google.com/file/d/1zYokJqtHcP1_JwsojfpR2_xMc_DUu63Q/view',
    youtubeVideoEmbed: 'https://drive.google.com/file/d/1zYokJqtHcP1_JwsojfpR2_xMc_DUu63Q/preview',
    thumbnail: 'https://lh3.googleusercontent.com/d/1zYokJqtHcP1_JwsojfpR2_xMc_DUu63Q=w640',
    hasEad:false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['marketing', 'vídeo marketing', 'divulgação', 'campanhas', 'treinamento', 'institucional']
  },
  {
    id: 'video-logistica',
    videoCategory: 'logistica',
    categoryLabel: 'Logística',
    title: 'Logística & Entregas',
    description: 'Orientações, fluxos de transporte, expedição e logística da UniFort.',
    youtubeVideoUrl: 'https://drive.google.com/file/d/1ZagC6vH2PKAZ4J3fh1LB0ihFuveNS0TH/view',
    youtubeVideoEmbed: 'https://drive.google.com/file/d/1ZagC6vH2PKAZ4J3fh1LB0ihFuveNS0TH/preview',
    thumbnail: 'https://lh3.googleusercontent.com/d/1ZagC6vH2PKAZ4J3fh1LB0ihFuveNS0TH=w640',
    hasEad:false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['logística', 'logistica', 'transporte', 'entregas', 'rotas', 'expedição', 'joab', 'tutorial']
  },
  {
    id: 'video-credito',
    videoCategory: 'credito',
    categoryLabel: 'Crédito',
    title: 'Crédito, Cobrança e Cadastro',
    description: 'Instruções e procedimentos sobre liberação de crédito, cadastro e cobrança.',
    youtubeVideoUrl: 'https://drive.google.com/file/d/1bbt9tVhQbV-EniGdO2F7sug6Nbj49Iy7/view',
    youtubeVideoEmbed: 'https://drive.google.com/file/d/1bbt9tVhQbV-EniGdO2F7sug6Nbj49Iy7/preview',
    thumbnail: 'https://lh3.googleusercontent.com/d/1bbt9tVhQbV-EniGdO2F7sug6Nbj49Iy7=w640',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['crédito', 'credito', 'cobrança', 'cobranca', 'cadastro', 'análise', 'liberação', 'lorena', 'tutorial']
  },
  {
    id: 'video-institucional',
    videoCategory: 'institucional',
    categoryLabel: 'Institucional',
    title: 'Institucional UniFort',
    description: 'Vídeo institucional com a história, estrutura e valores da UniFort.',
    youtubeVideoUrl: 'https://drive.google.com/file/d/1hM0nICVJh-RL3SYLmdAIEDUkS258gtay/view',
    youtubeVideoEmbed: 'https://drive.google.com/file/d/1hM0nICVJh-RL3SYLmdAIEDUkS258gtay/preview',
    thumbnail: 'https://lh3.googleusercontent.com/d/1hM0nICVJh-RL3SYLmdAIEDUkS258gtay=w640',
    hasEad: false, // Mude para false para desativar a avaliação EAD deste vídeo
    eadFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_FORMS_URL/viewform?embedded=true',
    tags: ['institucional', 'unifort', 'empresa', 'apresentação', 'história', 'valores', 'vídeo']
  }
];

// ==========================================================================
// 1.2 BASE DE DADOS DE CATÁLOGOS E CADERNOS EM PDF (AUTO ELÉTRICA, PESADA, QUÍMICO, FIXAÇÃO)
// ==========================================================================
const DOCS_DATA = [
  // {
  //   id: 'cat-auto-eletrica',
  //   title: 'Catálogo Linha Auto Elétrica',
  //   category: 'auto-eletrica',
  //   categoryLabel: 'Auto Elétrica',
  //   description: 'Linha completa: lâmpadas halógenas e LED, relés automotivos, fusíveis, sensores e chicotes elétricos.',
  //   pdfUrl: 'https://docs.google.com/presentation/d/16GcCRQG5eJyBb6sAlI-6NpQdlfjgda20/preview', // Substitua pelo link oficial do catálogo de Auto Elétrica
  //   fileSize: '3.4 MB',
  //   pages: 'Catálogo Oficial'
  // },
  {
    id: 'cat-linha_pesada',
    title: 'Manual de Treinamento Linha Pesada',
    category: 'pesada',
    categoryLabel: 'Pesada',
    description: 'Treinamento técnico e comercial Linha Pesada: caminhões, carretas, ônibus e utilitários.',
    pdfUrl: 'https://docs.google.com/presentation/d/16GcCRQG5eJyBb6sAlI-6NpQdlfjgda20/preview',
    fileSize: '2.4 MB',
    pages: '15 págs'
  },
  // {
  //   id: 'cat-linha_quimico',
  //   title: 'Catálogo Linha Química',
  //   category: 'quimico',
  //   categoryLabel: 'Químico',
  //   description: 'Silicones neutros e acéticos, desengripantes, travas químicas, aditivos, selantes e produtos de manutenção.',
  //   pdfUrl: 'https://drive.google.com/file/d/11Unhu7lW86WQ7rA7CMXUszNNhD_wSf2O/preview', // Substitua pelo link oficial do catálogo de Químicos
  //   fileSize: '2.8 MB',
  //   pages: 'Catálogo Oficial'
  // },
  {
    id: 'cat-Material_Paquimetro',
    title: 'Guia do Paquímetro',
    category: 'fixacao',
    categoryLabel: 'Fixação',
    description: 'Domínio da fixação: Parafusos sextavados, porcas, arruelas, barras e guia prático do paquímetro.',
    pdfUrl: 'https://drive.google.com/file/d/11Unhu7lW86WQ7rA7CMXUszNNhD_wSf2O/preview',
    fileSize: '1.2 MB',
    pages: '15 págs'
  }
];

// VARIÁVEIS DE CONTROLE DE FLUXO DA NAVEGAÇÃO E FILTROS
let openedFromMenu = false; // Indica se o modal de solução foi aberto a partir da lista do menu
let openedFromEadList = false; // Indica se a avaliação EAD foi aberta a partir da lista direta de EADs
let currentCategoryFilter = 'todos'; // Categoria ativa ('todos', 'dica', 'conexao', 'login', 'checklist')
let currentSortOrder = 'type'; // Padrão: 'type' (organizado por categoria) ou 'alpha' (A-Z)
let currentVideoCategory = 'all'; // Categoria ativa de vídeos ('all', 'ead', 'hotsales', 'credito', 'logistica', etc.)
let isOnlyEadFilterActive = false; // Filtro rápido para exibir somente vídeos com avaliação EAD
let activeEadSubjectId = null; // ID do assunto EAD atualmente em exibição no formulário
let currentGlobalSearchType = 'all'; // Categoria ativa na Busca Geral Coringa ('all', 'ajuda', 'video', 'doc', 'ead', 'extra')

// 2. REFERÊNCIAS DOS ELEMENTOS DOM
const openVideoCategoriesModalBtn = document.getElementById('openVideoCategoriesModalBtn');

// Referências da Busca Geral Coringa (Global Search Unificada)
const globalSearchModal = document.getElementById('globalSearchModal');
const globalSearchCloseBtn = document.getElementById('globalSearchCloseBtn');
const globalSearchInput = document.getElementById('globalSearchInput');
const globalClearSearchBtn = document.getElementById('globalClearSearchBtn');
const globalSearchResultsList = document.getElementById('globalSearchResultsList');
const globalSearchStatusBar = document.getElementById('globalSearchStatusBar');
const globalSearchSummaryText = document.getElementById('globalSearchSummaryText');
const globalFilterPills = document.getElementById('globalFilterPills');

// Referências do Hub de Seleção de Treinamentos (3 Opções)
const trainingHubModal = document.getElementById('trainingHubModal');
const trainingHubCloseBtn = document.getElementById('trainingHubCloseBtn');
const hubOptionVideos = document.getElementById('hubOptionVideos');
const hubOptionDocs = document.getElementById('hubOptionDocs');
const hubOptionEad = document.getElementById('hubOptionEad');

// Referências de Documentações em PDF
const trainingDocsModal = document.getElementById('trainingDocsModal');
const trainingDocsCloseBtn = document.getElementById('trainingDocsCloseBtn');
const backToHubFromDocsBtn = document.getElementById('backToHubFromDocsBtn');
const docsViewAllBtn = document.getElementById('docsViewAllBtn');
const docsSearchInput = document.getElementById('docsSearchInput');
const docsClearSearchBtn = document.getElementById('docsClearSearchBtn');
const docsCardsList = document.getElementById('docsCardsList');

// Referências de Avaliação EAD (Lista Direta)
const trainingEadModal = document.getElementById('trainingEadModal');
const trainingEadCloseBtn = document.getElementById('trainingEadCloseBtn');
const backToHubFromEadBtn = document.getElementById('backToHubFromEadBtn');
const eadSearchInput = document.getElementById('eadSearchInput');
const eadClearSearchBtn = document.getElementById('eadClearSearchBtn');
const eadAssessmentsList = document.getElementById('eadAssessmentsList');

// Modal de Vídeos e Controles
const videoCategoriesModal = document.getElementById('videoCategoriesModal');
const videoCategoriesCloseBtn = document.getElementById('videoCategoriesCloseBtn');
const backToHubFromVideosBtn = document.getElementById('backToHubFromVideosBtn');
const videoSearchInput = document.getElementById('videoSearchInput');
const videoClearSearchBtn = document.getElementById('videoClearSearchBtn');
const videoCardsList = document.getElementById('videoCardsList');
const btnFilterOnlyEad = document.getElementById('btnFilterOnlyEad');

// Referências da Central de Treinamentos & Avaliação EAD
const trainingViewVideos = document.getElementById('trainingViewVideos');
const trainingViewEad = document.getElementById('trainingViewEad');
const trainingVideosControls = document.getElementById('trainingVideosControls');
const eadBackToVideosBtn = document.getElementById('eadBackToVideosBtn');
const eadActiveSubjectBadge = document.getElementById('eadActiveSubjectBadge');
const eadActiveSubjectTitle = document.getElementById('eadActiveSubjectTitle');
const eadWatchRelatedVideoBtn = document.getElementById('eadWatchRelatedVideoBtn');
const eadMainGoogleForms = document.getElementById('eadMainGoogleForms');

const openMenuModalBtn = document.getElementById('openMenuModalBtn');
const systemHelpMenuModal = document.getElementById('systemHelpMenuModal');
const menuModalCloseBtn = document.getElementById('menuModalCloseBtn');
const menuOptionsList = document.getElementById('menuOptionsList');
const modalSearchInput = document.getElementById('modalSearchInput');
const modalClearSearchBtn = document.getElementById('modalClearSearchBtn');
const sortOrderSelect = document.getElementById('sortOrderSelect');
const modalCategoryFilters = document.getElementById('modalCategoryFilters');

const solutionModal = document.getElementById('solutionModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalNoticeText = document.getElementById('modalNoticeText');
const modalCausesList = document.getElementById('modalCausesList');
const modalStepsList = document.getElementById('modalStepsList');
const modalVisualPreview = document.getElementById('modalVisualPreview');
const cardsGrid = document.getElementById('cardsGrid');
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Função global para expandir/recolher as Possíveis Causas no Modal de Solução
window.toggleCausesSection = function(e) {
  if (e) {
    if (e._causesToggleHandled) return;
    e._causesToggleHandled = true;
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }

  const causesSection = document.getElementById('causesSection');
  const causesToggleBtn = document.getElementById('causesToggleBtn');
  const causesContentBox = document.getElementById('causesContentBox');
  const causesStatusHint = document.getElementById('causesStatusHint');

  if (!causesContentBox) return;

  const isCurrentlyOpen = causesContentBox.classList.contains('is-open') || 
                          causesContentBox.style.display === 'block' ||
                          (causesToggleBtn && causesToggleBtn.getAttribute('aria-expanded') === 'true');

  if (isCurrentlyOpen) {
    causesContentBox.style.display = 'none';
    causesContentBox.classList.remove('is-open');
    if (causesToggleBtn) causesToggleBtn.setAttribute('aria-expanded', 'false');
    if (causesSection) causesSection.classList.remove('is-expanded');
    if (causesStatusHint) causesStatusHint.textContent = '(clique para ver)';
  } else {
    causesContentBox.style.display = 'block';
    causesContentBox.classList.add('is-open');
    if (causesToggleBtn) causesToggleBtn.setAttribute('aria-expanded', 'true');
    if (causesSection) causesSection.classList.add('is-expanded');
    if (causesStatusHint) causesStatusHint.textContent = '(clique para ocultar)';
  }
};

let fullscreenYtPlayer = null;
let fullscreenYtPoll = null;

function handleVideoCompletion(subjectId) {
  const targetId = subjectId || activeEadSubjectId || currentPlayingVideoId || 'video-uso-do-hotsales';
  markEadVideoAsCompleted(targetId);
  showToast('🎉 Parabéns! Você concluiu a videoaula. A avaliação oficial está liberada!');

  // Atualiza botão no player de tela cheia se estiver aberto
  const playerJumpEadBtn = document.getElementById('playerJumpEadBtn');
  if (playerJumpEadBtn) {
    playerJumpEadBtn.innerHTML = '📝 Fazer EAD (Liberado ✓)';
    playerJumpEadBtn.style.background = '#059669';
    playerJumpEadBtn.style.borderColor = '#10b981';
  }

  // Se o modal EAD estiver aberto e bloqueado, desbloqueia na hora
  const lockedState = document.getElementById('eadLockedState');
  if (lockedState && lockedState.style.display !== 'none') {
    showEadUnlockedState(targetId);
  }
}

// Funções globais para o Modal de Vídeo Tutorial em Tela Cheia (YouTube / Google Drive)
window.openVideoModal = function(embedUrl, directUrl, title) {
  const videoModal = document.getElementById('videoFullscreenModal');
  const iframe = document.getElementById('fullscreenVideoIframe');
  const externalLink = document.getElementById('videoExternalYtLink');
  const titleEl = document.getElementById('videoFullscreenTitle');
  if (!videoModal || !iframe) return;

  const matchingVideo = VIDEOS_DATA.find(v => 
    (v.youtubeVideoEmbed && embedUrl && v.youtubeVideoEmbed.split('?')[0] === embedUrl.split('?')[0]) || 
    (v.youtubeVideoUrl && directUrl && v.youtubeVideoUrl.split('?')[0] === directUrl.split('?')[0]) ||
    (v.youtubeVideoEmbed && embedUrl && embedUrl.includes('/file/d/') && v.youtubeVideoEmbed.includes(embedUrl.split('/file/d/')[1]?.split('/')[0])) ||
    (v.title && title && v.title.toLowerCase() === title.toLowerCase())
  );
  currentPlayingVideoId = matchingVideo ? matchingVideo.id : null;

  if (fullscreenYtPoll) {
    clearInterval(fullscreenYtPoll);
    fullscreenYtPoll = null;
  }

  let finalEmbed = embedUrl || (matchingVideo ? matchingVideo.youtubeVideoEmbed : '') || 'https://www.youtube-nocookie.com/embed/HvAo73OVPlY?autoplay=1&rel=0';
  const isDrive = (finalEmbed && finalEmbed.includes('drive.google.com')) || 
                  (directUrl && directUrl.includes('drive.google.com')) ||
                  (matchingVideo && (
                    (matchingVideo.youtubeVideoUrl && matchingVideo.youtubeVideoUrl.includes('drive.google.com')) ||
                    (matchingVideo.youtubeVideoEmbed && matchingVideo.youtubeVideoEmbed.includes('drive.google.com'))
                  ));

  const playerJumpEadBtn = document.getElementById('playerJumpEadBtn');

  if (isDrive) {
    finalEmbed = finalEmbed.replace(/\/view(\?.*)?$/, '/preview');
    if (!finalEmbed.includes('/preview') && finalEmbed.includes('/file/d/')) {
      finalEmbed = finalEmbed.split('?')[0] + '/preview';
    }
  } else if (finalEmbed.includes('youtube') && !finalEmbed.includes('enablejsapi=1')) {
    finalEmbed += (finalEmbed.includes('?') ? '&' : '?') + 'enablejsapi=1';
  }
  iframe.src = finalEmbed;

  // Inicializa monitoramento YouTube no player de tela cheia
  if (!isDrive) {
    const ytIdMatch = (directUrl || finalEmbed || '').match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    const ytId = ytIdMatch ? ytIdMatch[1] : 'Ki_7Dl3bs1k';

    if (window.YT && window.YT.Player) {
      try {
        if (fullscreenYtPlayer && typeof fullscreenYtPlayer.loadVideoById === 'function') {
          fullscreenYtPlayer.loadVideoById(ytId);
        } else {
          fullscreenYtPlayer = new YT.Player('fullscreenVideoIframe', {
            events: {
              'onStateChange': function(event) {
                if (event.data === (window.YT?.PlayerState?.ENDED ?? 0)) {
                  handleVideoCompletion(currentPlayingVideoId);
                }
              }
            }
          });
        }
      } catch (e) {}
    }

    // Polling ativo no player de tela cheia para detectar o fim
    fullscreenYtPoll = setInterval(() => {
      try {
        if (fullscreenYtPlayer && typeof fullscreenYtPlayer.getCurrentTime === 'function' && typeof fullscreenYtPlayer.getDuration === 'function') {
          const cur = fullscreenYtPlayer.getCurrentTime();
          const dur = fullscreenYtPlayer.getDuration();
          if (dur > 0 && cur >= (dur - 2)) {
            handleVideoCompletion(currentPlayingVideoId);
            clearInterval(fullscreenYtPoll);
          }
        }
      } catch (e) {}
    }, 1000);
  }

  let finalDirect = directUrl || (matchingVideo ? matchingVideo.youtubeVideoUrl : '') || 'https://youtu.be/HvAo73OVPlY';
  if (isDrive && finalDirect.includes('/preview')) {
    finalDirect = finalDirect.replace('/preview', '/view?usp=sharing');
  }

  if (externalLink) {
    externalLink.href = finalDirect;
    if (isDrive) {
      externalLink.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-right: 5px; vertical-align: middle;">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/>
        </svg>
        <span>Abrir no Google Drive ↗</span>
      `;
      externalLink.title = 'Abrir o vídeo diretamente no Google Drive';
    } else {
      externalLink.innerHTML = `
        <svg class="youtube-btn-icon" viewBox="0 0 24 24" width="18" height="18" style="margin-right: 5px; vertical-align: middle;">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#ff0000"/>
          <polygon points="9.545,8.432 15.818,12 9.545,15.568" fill="#ffffff"/>
        </svg>
        <span>Abrir no YouTube ↗</span>
      `;
      externalLink.title = 'Abrir diretamente no site/app do YouTube';
    }
  }

  if (titleEl) {
    titleEl.textContent = title || (matchingVideo ? matchingVideo.title : 'Vídeo Tutorial');
  }

  // Oculta ou exibe o botão de EAD no topo do player
  if (playerJumpEadBtn) {
    if (!matchingVideo || matchingVideo.hasEad === false || !matchingVideo.eadFormUrl || matchingVideo.eadFormUrl.trim() === '') {
      playerJumpEadBtn.style.display = 'none';
    } else {
      playerJumpEadBtn.style.display = 'inline-flex';
      const isWatched = isEadVideoCompleted(matchingVideo.id);
      if (isWatched) {
        playerJumpEadBtn.innerHTML = '📝 Fazer EAD (Liberado ✓)';
        playerJumpEadBtn.style.background = '#059669';
        playerJumpEadBtn.style.borderColor = '#10b981';
      } else {
        playerJumpEadBtn.innerHTML = '🔒 Fazer EAD (Assista até o fim)';
        playerJumpEadBtn.style.background = '#334155';
        playerJumpEadBtn.style.borderColor = '#475569';
      }
    }
  }

  videoModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Tenta ativar a API de tela cheia nativa no container do vídeo
  const dialog = videoModal.querySelector('.video-fullscreen-dialog');
  if (dialog && typeof dialog.requestFullscreen === 'function') {
    dialog.requestFullscreen().catch(() => {});
  }
};

window.closeVideoModal = function() {
  const videoModal = document.getElementById('videoFullscreenModal');
  const iframe = document.getElementById('fullscreenVideoIframe');
  if (!videoModal) return;

  if (fullscreenYtPoll) {
    clearInterval(fullscreenYtPoll);
    fullscreenYtPoll = null;
  }
  if (fullscreenYtPlayer && typeof fullscreenYtPlayer.stopVideo === 'function') {
    try { fullscreenYtPlayer.stopVideo(); } catch (e) {}
  }

  if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
    document.exitFullscreen().catch(() => {});
  }

  if (iframe) iframe.src = ''; // Para imediatamente o áudio e a reprodução
  videoModal.style.display = 'none';

  if (solutionModal && solutionModal.style.display === 'flex') {
    document.body.style.overflow = 'hidden';
  } else if (systemHelpMenuModal && systemHelpMenuModal.style.display === 'flex') {
    document.body.style.overflow = 'hidden';
  } else if (videoCategoriesModal && videoCategoriesModal.style.display === 'flex') {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
};

// 3. INICIALIZAÇÃO E EVENTOS
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

function initApp() {
  updateCategoryPillCounts();
  applyMenuFilterAndSort();
  updateVideoTabCounts();
  applyVideoFilter();
  renderCards();
  initEvents();
  initPwaInstall();
}

function initEvents() {
  // Abrir o Modal da Central de Treinamentos (Hub de Seleção com as 3 Opções)
  if (openVideoCategoriesModalBtn) {
    openVideoCategoriesModalBtn.addEventListener('click', () => openTrainingHubModal());
  }

  // Ações do Hub de Treinamentos
  if (trainingHubCloseBtn) {
    trainingHubCloseBtn.addEventListener('click', closeTrainingHubModal);
  }
  if (trainingHubModal) {
    trainingHubModal.addEventListener('click', (e) => {
      if (e.target === trainingHubModal) closeTrainingHubModal();
    });
  }
  if (hubOptionVideos) {
    hubOptionVideos.addEventListener('click', () => {
      closeTrainingHubModal();
      openVideoCategoriesModal();
    });
  }
  if (hubOptionDocs) {
    hubOptionDocs.addEventListener('click', () => {
      closeTrainingHubModal();
      openDocsModal();
    });
  }
  if (hubOptionEad) {
    hubOptionEad.addEventListener('click', () => {
      closeTrainingHubModal();
      openEadListModal();
    });
  }

  // Ações do Modal de Documentações em PDF
  if (trainingDocsCloseBtn) {
    trainingDocsCloseBtn.addEventListener('click', closeDocsModal);
  }
  if (trainingDocsModal) {
    trainingDocsModal.addEventListener('click', (e) => {
      if (e.target === trainingDocsModal) closeDocsModal();
    });
  }
  if (backToHubFromDocsBtn) {
    backToHubFromDocsBtn.addEventListener('click', () => {
      closeDocsModal();
    });
  }
  if (docsSearchInput) {
    docsSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (docsClearSearchBtn) docsClearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
      renderDocsCardsList();
    });
  }
  if (docsClearSearchBtn) {
    docsClearSearchBtn.addEventListener('click', () => {
      if (docsSearchInput) docsSearchInput.value = '';
      docsClearSearchBtn.style.display = 'none';
      renderDocsCardsList();
      docsSearchInput.focus();
    });
  }

  if (docsViewAllBtn) {
    docsViewAllBtn.addEventListener('click', () => {
      openDocsModal('all');
    });
  }

  // Ações do Modal de Busca Geral Coringa
  if (globalSearchCloseBtn) {
    globalSearchCloseBtn.addEventListener('click', closeGlobalSearchModal);
  }
  if (globalSearchModal) {
    globalSearchModal.addEventListener('click', (e) => {
      if (e.target === globalSearchModal) closeGlobalSearchModal();
    });
  }
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (globalClearSearchBtn) globalClearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
      renderGlobalSearchResults();
    });
  }
  if (globalClearSearchBtn) {
    globalClearSearchBtn.addEventListener('click', () => {
      if (globalSearchInput) globalSearchInput.value = '';
      globalClearSearchBtn.style.display = 'none';
      renderGlobalSearchResults();
      if (globalSearchInput) globalSearchInput.focus();
    });
  }

  // Filtros por Categoria na Busca Coringa
  document.querySelectorAll('.global-filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.global-filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentGlobalSearchType = pill.getAttribute('data-type') || 'all';
      renderGlobalSearchResults();
    });
  });

  // Atalho de Teclado ESC para fechar Busca Coringa
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && globalSearchModal && globalSearchModal.style.display !== 'none') {
      closeGlobalSearchModal();
    }
  });

  // Eventos dos Links do Dropdown no Cabeçalho
  document.querySelectorAll('.nav-dropdown-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.getAttribute('data-catalog-cat') || 'all';
      const dropdownItem = document.getElementById('navDocsDropdownItem');
      if (dropdownItem) dropdownItem.classList.remove('dropdown-open');
      openDocsModal(cat);
    });
  });

  // Eventos dos Sublinks no Menu Mobile Drawer
  document.querySelectorAll('.mobile-subnav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (mobileNavDrawer) mobileNavDrawer.classList.remove('is-open');
      const cat = link.getAttribute('data-catalog-cat') || 'all';
      openDocsModal(cat);
    });
  });

  // Ações do Modal de Avaliações EAD
  if (trainingEadCloseBtn) {
    trainingEadCloseBtn.addEventListener('click', closeEadListModal);
  }
  if (trainingEadModal) {
    trainingEadModal.addEventListener('click', (e) => {
      if (e.target === trainingEadModal) closeEadListModal();
    });
  }
  if (backToHubFromEadBtn) {
    backToHubFromEadBtn.addEventListener('click', () => {
      closeEadListModal();
      openTrainingHubModal();
    });
  }
  if (eadSearchInput) {
    eadSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (eadClearSearchBtn) eadClearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
      renderEadAssessmentsList();
    });
  }
  if (eadClearSearchBtn) {
    eadClearSearchBtn.addEventListener('click', () => {
      if (eadSearchInput) eadSearchInput.value = '';
      eadClearSearchBtn.style.display = 'none';
      renderEadAssessmentsList();
      eadSearchInput.focus();
    });
  }

  // Voltar ao Hub de Treinamentos a partir do Modal de Vídeos
  if (backToHubFromVideosBtn) {
    backToHubFromVideosBtn.addEventListener('click', () => {
      closeVideoCategoriesModal();
      openTrainingHubModal();
    });
  }

  // Voltar da visualização do formulário EAD para os vídeos ou para a lista de EADs
  if (eadBackToVideosBtn) {
    eadBackToVideosBtn.addEventListener('click', backToVideosList);
  }



  // Ouvinte de mensagens do YouTube IFrame para detectar quando o vídeo atinge o fim (PlayerState.ENDED = 0)
  window.addEventListener('message', (event) => {
    try {
      let data = event.data;
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch (e) { return; }
      }
      if (!data) return;

      let ended = false;
      if (data.event === 'onStateChange' && (data.info === 0 || data.data === 0)) {
        ended = true;
      } else if (data.event === 'infoDelivery' && data.info && data.info.playerState === 0) {
        ended = true;
      } else if (data.info && data.info.playerState === 0) {
        ended = true;
      }

      if (ended) {
        const subjectId = activeEadSubjectId || currentPlayingVideoId || 'video-uso-do-hotsales';
        handleVideoCompletion(subjectId);
      }
    } catch (err) {}
  });

  // Envia heartbeat 'listening' para que os iframes do YouTube emitam eventos
  setInterval(() => {
    try {
      const iframes = document.querySelectorAll('iframe');
      iframes.forEach(ifr => {
        if (ifr && ifr.contentWindow && (ifr.src.includes('youtube') || ifr.src.includes('youtu.be'))) {
          ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), '*');
        }
      });
    } catch (e) {}
  }, 500);

  // Botão para assistir à aula em vídeo a partir do topo do formulário EAD
  if (eadWatchRelatedVideoBtn) {
    eadWatchRelatedVideoBtn.addEventListener('click', () => {
      if (activeEadSubjectId) {
        const item = VIDEOS_DATA.find(v => v.id === activeEadSubjectId);
        if (item) {
          window.openVideoModal(item.youtubeVideoEmbed, item.youtubeVideoUrl, item.title);
        }
      }
    });
  }

  // Atalho dentro do player de vídeo para fazer avaliação EAD
  const playerJumpEadBtn = document.getElementById('playerJumpEadBtn');
  if (playerJumpEadBtn) {
    playerJumpEadBtn.addEventListener('click', () => {
      let targetId = currentPlayingVideoId || activeEadSubjectId || 'video-uso-do-hotsales';
      const isWatched = isEadVideoCompleted(targetId);
      if (!isWatched) {
        showToast('⚠️ Assista ao vídeo explicativo até o final para liberar a avaliação EAD.');
        return;
      }
      window.closeVideoModal();
      openVideoCategoriesModal(targetId);
    });
  }

  // Fechar o Modal de Treinamentos
  if (videoCategoriesCloseBtn) {
    videoCategoriesCloseBtn.addEventListener('click', closeVideoCategoriesModal);
  }

  // Clicar fora do Modal de Treinamentos fecha a janela
  if (videoCategoriesModal) {
    videoCategoriesModal.addEventListener('click', (e) => {
      if (e.target === videoCategoriesModal) closeVideoCategoriesModal();
    });
  }

  // Pesquisa no Modal de Vídeos
  if (videoSearchInput) {
    videoSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (videoClearSearchBtn) {
        videoClearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
      }
      applyVideoFilter();
    });
  }

  if (videoClearSearchBtn) {
    videoClearSearchBtn.addEventListener('click', () => {
      if (videoSearchInput) videoSearchInput.value = '';
      videoClearSearchBtn.style.display = 'none';
      applyVideoFilter();
      videoSearchInput.focus();
    });
  }

  // Botão Toggle "Somente com EAD" ao lado da barra de pesquisa
  if (btnFilterOnlyEad) {
    btnFilterOnlyEad.addEventListener('click', () => {
      isOnlyEadFilterActive = !isOnlyEadFilterActive;
      btnFilterOnlyEad.classList.toggle('active', isOnlyEadFilterActive);
      applyVideoFilter();
    });
  }

  // Abas de categorias de vídeos (Todos, HotSales, Marketing, Logística, Crédito, Institucional)
  const videoTabBtns = document.querySelectorAll('#videoCategoryTabs .video-tab-btn');
  videoTabBtns.forEach(tab => {
    tab.addEventListener('click', () => {
      videoTabBtns.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentVideoCategory = tab.dataset.videocat || 'all';
      applyVideoFilter();
    });
  });

  // Abrir o Modal de Menu de Opções
  if (openMenuModalBtn) {
    openMenuModalBtn.addEventListener('click', openMenuModal);
  }

  // Fechar o Modal de Menu de Opções
  if (menuModalCloseBtn) {
    menuModalCloseBtn.addEventListener('click', () => closeMenuModal(true));
  }

  // Clicar fora do Modal de Menu fecha a janela
  if (systemHelpMenuModal) {
    systemHelpMenuModal.addEventListener('click', (e) => {
      if (e.target === systemHelpMenuModal) closeMenuModal(true);
    });
  }

  // Pesquisa Inteligente no Modal de Menu
  if (modalSearchInput) {
    modalSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (modalClearSearchBtn) {
        modalClearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
      }
      applyMenuFilterAndSort();
    });
  }

  if (modalClearSearchBtn) {
    modalClearSearchBtn.addEventListener('click', () => {
      if (modalSearchInput) modalSearchInput.value = '';
      modalClearSearchBtn.style.display = 'none';
      applyMenuFilterAndSort();
      modalSearchInput.focus();
    });
  }

  // Filtros por Tipo de Cartão no Modal (Pills)
  const catPills = document.querySelectorAll('#modalCategoryFilters .cat-pill-btn');
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      catPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategoryFilter = pill.dataset.category;
      applyMenuFilterAndSort();
    });
  });

  // Ordenação da lista no modal (padrão: por categoria)
  if (sortOrderSelect) {
    sortOrderSelect.value = currentSortOrder;
    sortOrderSelect.addEventListener('change', (e) => {
      currentSortOrder = e.target.value;
      applyMenuFilterAndSort();
    });
  }

  // Fechar Modal de Solução
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Clicar no fundo escuro fecha o modal
  if (solutionModal) {
    solutionModal.addEventListener('click', (e) => {
      if (e.target === solutionModal) closeModal();
    });
  }

  // Fechar qualquer modal ao pressionar ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeVideoModal();
      closeModal();
      closeMenuModal(true);
      closeVideoCategoriesModal();
      closeTrainingHubModal();
      closeDocsModal();
      closeEadListModal();
    }
  });

  // Botão Voltar ao Topo
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'flex';
      } else {
        scrollTopBtn.style.display = 'none';
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 4. FUNÇÕES DO MODAL DE MENU DE OPÇÕES COM BUSCA INTELIGENTE
function openMenuModal() {
  if (!systemHelpMenuModal) return;
  systemHelpMenuModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Reseta ou reaplica filtros ao abrir o menu
  applyMenuFilterAndSort();

  // Foco no campo de busca para digitação rápida sem forçar zoom no mobile
  if (modalSearchInput && document.activeElement === modalSearchInput) {
    modalSearchInput.blur();
  }
}

function applyMenuFilterAndSort() {
  const query = modalSearchInput ? modalSearchInput.value : '';
  const normalizedQuery = normalizeString(query);

  let filtered = HELP_DATA.filter(item => {
    // 1. Filtro por categoria ativa nas abas do modal
    if (currentCategoryFilter !== 'todos' && item.category !== currentCategoryFilter) {
      return false;
    }

    // 2. Filtro por busca textual inteligente
    if (!normalizedQuery) return true;

    const titleMatch = normalizeString(item.title).includes(normalizedQuery);
    const subtitleMatch = item.subtitle ? normalizeString(item.subtitle).includes(normalizedQuery) : false;
    const catMatch = normalizeString(item.categoryLabel).includes(normalizedQuery);
    const tagMatch = item.tags && item.tags.some(tag => normalizeString(tag).includes(normalizedQuery));
    const causeMatch = item.causes && item.causes.some(cause => normalizeString(cause).includes(normalizedQuery));

    return titleMatch || subtitleMatch || catMatch || tagMatch || causeMatch;
  });

  renderMenuOptions(filtered);
}

function renderMenuOptions(data) {
  if (!menuOptionsList) return;

  if (data.length === 0) {
    menuOptionsList.innerHTML = `
      <div class="menu-empty-state">
        <div class="menu-empty-icon">🔍</div>
        <h4>Nenhuma opção encontrada</h4>
        <p>Tente buscar por outra palavra-chave ou limpe o campo de busca.</p>
      </div>
    `;
    return;
  }

  if (currentSortOrder === 'type') {
    // Organizado e agrupado por tipo de cartão
    const categoryConfigs = [
      { key: 'dica', label: '💡 DICAS DO SISTEMA', class: 'group-dica' },
      { key: 'conexao', label: '📶 CONEXÃO & BANCO DE DADOS', class: 'group-conexao' },

      { key: 'login', label: '🔑 LOGIN & PERMISSÃO', class: 'group-login' },
      { key: 'checklist', label: '📋 CHECKLIST INICIAL', class: 'group-checklist' }
    ];

    let overallIndex = 1;
    let html = '';

    categoryConfigs.forEach(cfg => {
      const groupItems = data
        .filter(x => x.category === cfg.key)
        .sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));

      if (groupItems.length > 0) {
        html += `
          <div class="menu-group-header ${cfg.class}">
            <span>${cfg.label} (${groupItems.length})</span>
          </div>
        `;

        html += groupItems.map(item => `
          <div class="menu-option-item category-${item.category} ${item.badgeClass}" data-id="${item.id}">
            <div class="menu-option-num">${overallIndex++}</div>
            <div class="menu-option-content">
              <div class="menu-option-title">${item.title}</div>
              <span class="menu-option-badge ${item.badgeClass}">${item.categoryLabel}</span>
            </div>
            <span class="menu-option-arrow" aria-hidden="true">→</span>
          </div>
        `).join('');
      }
    });

    menuOptionsList.innerHTML = html;
  } else {
    // Ordenar de A a Z por título
    const sorted = [...data].sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));

    menuOptionsList.innerHTML = sorted.map((item, index) => `
      <div class="menu-option-item category-${item.category} ${item.badgeClass}" data-id="${item.id}">
        <div class="menu-option-num">${index + 1}</div>
        <div class="menu-option-content">
          <div class="menu-option-title">${item.title}</div>
          <span class="menu-option-badge ${item.badgeClass}">${item.categoryLabel}</span>
        </div>
        <span class="menu-option-arrow" aria-hidden="true">→</span>
      </div>
    `).join('');
  }

  // Adicionar eventos de clique em cada opção do menu
  document.querySelectorAll('.menu-option-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      openedFromMenu = true;
      closeMenuModal(false); // Fecha o menu sem resetar o estado de navegação
      openModal(id);
    });
  });
}

function updateCategoryPillCounts() {
  const counts = {
    todos: HELP_DATA.length,
    dica: HELP_DATA.filter(x => x.category === 'dica').length,
    conexao: HELP_DATA.filter(x => x.category === 'conexao').length,
    login: HELP_DATA.filter(x => x.category === 'login').length,
    checklist: HELP_DATA.filter(x => x.category === 'checklist').length
  };

  document.querySelectorAll('.cat-pill-btn').forEach(pill => {
    const cat = pill.dataset.category;
    const badge = pill.querySelector('.pill-badge');
    if (badge && counts[cat] !== undefined) {
      badge.textContent = counts[cat];
    }
  });
}

function normalizeString(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function closeMenuModal(resetMenuState = true) {
  if (systemHelpMenuModal) systemHelpMenuModal.style.display = 'none';
  if (resetMenuState) openedFromMenu = false;
  
  if (solutionModal && solutionModal.style.display === 'none') {
    document.body.style.overflow = 'auto';
  }
}

// ==========================================================================
// FUNÇÕES DO HUB DE TREINAMENTOS (3 OPÇÕES: VÍDEOS, DOCUMENTAÇÕES, EAD)
// ==========================================================================
function openTrainingHubModal() {
  if (trainingHubModal) {
    trainingHubModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeTrainingHubModal() {
  if (trainingHubModal) {
    trainingHubModal.style.display = 'none';
  }

  if ((!solutionModal || solutionModal.style.display === 'none') &&
      (!systemHelpMenuModal || systemHelpMenuModal.style.display === 'none') &&
      (!videoCategoriesModal || videoCategoriesModal.style.display === 'none') &&
      (!trainingDocsModal || trainingDocsModal.style.display === 'none') &&
      (!trainingEadModal || trainingEadModal.style.display === 'none')) {
    document.body.style.overflow = 'auto';
  }
}

// ==========================================================================
// FUNÇÕES DE CATÁLOGOS E CADERNOS EM PDF (AUTO ELÉTRICA, PESADA, QUÍMICO, FIXAÇÃO)
// ==========================================================================
let currentDocsCategory = 'all';

function updateDocsCategoryUI(category) {
  const badgeEl = document.getElementById('trainingDocsBadge');
  const titleEl = document.getElementById('trainingDocsTitle');
  const subtitleEl = document.getElementById('trainingDocsSubtitle');
  const viewAllBtn = document.getElementById('docsViewAllBtn');
  const filterBar = document.getElementById('catalogFilterBar');

  if (category && category !== 'all') {
    const doc = DOCS_DATA.find(d => d.category === category);
    if (doc) {
      if (badgeEl) {
        badgeEl.textContent = `Linha ${doc.categoryLabel}`;
        badgeEl.className = `modal-badge tag-${doc.category}`;
      }
      if (titleEl) titleEl.textContent = doc.title;
      if (subtitleEl) subtitleEl.textContent = doc.description;
    }
    if (viewAllBtn) viewAllBtn.style.display = 'inline-flex';
    if (filterBar) filterBar.style.display = 'none';
  } else {
    if (badgeEl) {
      badgeEl.textContent = 'Documentos de treinamentos';
      badgeEl.className = 'modal-badge badge-docs';
    }
    if (titleEl) titleEl.textContent = 'Manuais';
    if (subtitleEl) subtitleEl.textContent = 'Consulte e faça o download dos manuais em PDF oficiais da UniFort:';
    if (viewAllBtn) viewAllBtn.style.display = 'none';
    if (filterBar) filterBar.style.display = 'flex';
  }
}

function openDocsModal(category = 'all') {
  currentDocsCategory = category || 'all';
  if (trainingDocsModal) {
    trainingDocsModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (docsSearchInput) docsSearchInput.value = '';
    if (docsClearSearchBtn) docsClearSearchBtn.style.display = 'none';
    updateDocsCategoryUI(currentDocsCategory);
    renderDocsCardsList();
  }
}

function closeDocsModal() {
  if (trainingDocsModal) {
    trainingDocsModal.style.display = 'none';
  }

  if ((!solutionModal || solutionModal.style.display === 'none') &&
      (!systemHelpMenuModal || systemHelpMenuModal.style.display === 'none') &&
      (!videoCategoriesModal || videoCategoriesModal.style.display === 'none') &&
      (!trainingEadModal || trainingEadModal.style.display === 'none') &&
      (!trainingHubModal || trainingHubModal.style.display === 'none') &&
      (!globalSearchModal || globalSearchModal.style.display === 'none')) {
    document.body.style.overflow = 'auto';
  }
}

function renderDocsCardsList() {
  if (!docsCardsList) return;

  const query = docsSearchInput ? normalizeString(docsSearchInput.value) : '';
  const filtered = DOCS_DATA.filter(doc => {
    const matchesCat = currentDocsCategory === 'all' || doc.category === currentDocsCategory;
    if (!matchesCat) return false;
    if (!query) return true;
    const titleMatch = normalizeString(doc.title).includes(query);
    const descMatch = normalizeString(doc.description).includes(query);
    const catMatch = normalizeString(doc.categoryLabel).includes(query);
    return titleMatch || descMatch || catMatch;
  });

  if (filtered.length === 0) {
    docsCardsList.innerHTML = `
      <div class="video-empty-state" style="grid-column: 1 / -1;">
        <div class="video-empty-icon">📁</div>
        <h4>Nenhum catálogo encontrado</h4>
        <p>Nenhum catálogo ou caderno corresponde ao filtro ou busca selecionada.</p>
        <button type="button" class="btn-clean-filter" onclick="openDocsModal('all')" style="margin-top: 10px; padding: 7px 16px; border-radius: 6px; background: #16375c; color: #fff; border: none; cursor: pointer; font-weight: 700;">Ver Todos os Catálogos</button>
      </div>
    `;
    return;
  }

  docsCardsList.innerHTML = filtered.map(doc => `
    <div class="doc-item-card">
      <div class="doc-card-header">
        <div class="doc-pdf-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <div class="doc-card-title-wrap">
          <span class="doc-category-badge tag-${doc.category}">${doc.categoryLabel}</span>
          <h4>${doc.title}</h4>
          <span class="doc-card-meta">${doc.fileSize ? `${doc.fileSize} • ` : ''}${doc.pages || 'Catálogo Oficial'}</span>
        </div>
      </div>
      <p class="doc-card-desc">${doc.description}</p>
      <div class="doc-card-actions">
        <a href="${doc.pdfUrl}" target="_blank" rel="noopener" class="btn-open-pdf" title="Abrir e consultar catálogo em PDF">
          <span>Abrir Catálogo (PDF) ↗</span>
        </a>
      </div>
    </div>
  `).join('');
}

// ==========================================================================
// FUNÇÕES DA BUSCA GERAL CORINGA (PESQUISAR EM TODO O CONTEÚDO DO PORTAL)
// ==========================================================================
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getGlobalSearchIndex() {
  const items = [];

  // 1. Dicas e Diagnósticos do HotSales (HELP_DATA)
  HELP_DATA.forEach(item => {
    items.push({
      id: item.id,
      type: 'ajuda',
      badgeLabel: 'Diagnóstico HotSales',
      badgeClass: 'badge-type-ajuda',
      title: item.title,
      subtitle: `${item.categoryLabel} • Diagnóstico de Sistema`,
      description: item.problemNotice || item.subtitle || (item.causes && item.causes[0]) || '',
      actionLabel: 'Ver Solução →',
      onSelect: () => {
        closeGlobalSearchModal();
        openModal(item.id);
      },
      corpus: normalizeString(`${item.id} ${item.title} ${item.subtitle || ''} ${item.problemNotice || ''} ${(item.causes || []).join(' ')} ${(item.tags || []).join(' ')} ${item.categoryLabel}`)
    });
  });

  // 2. Biblioteca de Vídeos (VIDEOS_DATA)
  VIDEOS_DATA.forEach(video => {
    items.push({
      id: video.id,
      type: 'video',
      badgeLabel: 'Vídeo Tutorial',
      badgeClass: 'badge-type-video',
      title: video.title,
      subtitle: `Treinamento ${video.categoryLabel} • Vídeo Aula`,
      description: video.description || 'Assista à videoaula explicativa com passo a passo das rotinas.',
      actionLabel: 'Assistir Vídeo ↗',
      onSelect: () => {
        closeGlobalSearchModal();
        window.openVideoModal(video.youtubeVideoEmbed, video.youtubeVideoUrl, video.title);
      },
      corpus: normalizeString(`${video.id} ${video.title} ${video.description} ${(video.tags || []).join(' ')} ${video.categoryLabel}`)
    });

    // Se tiver EAD, indexa como item de avaliação
    if (video.hasEad) {
      items.push({
        id: `ead-${video.id}`,
        type: 'ead',
        badgeLabel: 'Avaliação EAD',
        badgeClass: 'badge-type-ead',
        title: `Avaliação EAD: ${video.title}`,
        subtitle: `Questionário Oficial • Treinamento ${video.categoryLabel}`,
        description: `Formulário oficial de avaliação do treinamento ${video.title}. Teste seus conhecimentos e registre seu progresso.`,
        actionLabel: 'Fazer EAD 📝',
        onSelect: () => {
          closeGlobalSearchModal();
          openVideoCategoriesModal(video.id);
        },
        corpus: normalizeString(`ead avaliacao prova teste questionario certidao formulario responder ${video.title} ${video.categoryLabel}`)
      });
    }
  });

  // 3. Catálogos e Cadernos em PDF (DOCS_DATA)
  DOCS_DATA.forEach(doc => {
    items.push({
      id: doc.id,
      type: 'doc',
      badgeLabel: 'Catálogo Oficial (PDF)',
      badgeClass: 'badge-type-doc',
      title: doc.title,
      subtitle: `${doc.categoryLabel} • ${doc.pages || 'Catálogo Técnico'} • ${doc.fileSize || 'PDF'}`,
      description: doc.description || 'Catálogo técnico oficial com códigos, fotos e especificações de produtos.',
      actionLabel: 'Abrir Catálogo (PDF) ↗',
      onSelect: () => {
        closeGlobalSearchModal();
        openDocsModal(doc.category);
      },
      corpus: normalizeString(`${doc.id} ${doc.title} ${doc.description} ${doc.categoryLabel} parafuso paquimetro porca arruela lampada rele chicote silicone quimico aditivo graxa catalogo pdf`)
    });
  });

  // 4. Filiais UniFort
  items.push({
    id: 'info-filiais-unifort',
    type: 'extra',
    badgeLabel: 'Presença UniFort',
    badgeClass: 'badge-type-extra',
    title: 'Nossas Filiais & Centros de Distribuição',
    subtitle: 'Matriz e Logística Integrada',
    description: 'Consulte informações de atendimento da Matriz UniFort, CD Logístico Principal, telefones e canais de contato corporativos.',
    actionLabel: 'Ver Filiais →',
    onSelect: () => {
      closeGlobalSearchModal();
      const modal = document.getElementById('filiaisModal');
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    },
    corpus: normalizeString('filiais matriz unidades centro distribuicao logistica enderecos telefones contatos unifort')
  });

  // 5. Calculadora de Meta de Vendas
  items.push({
    id: 'tool-calculadora-meta',
    type: 'extra',
    badgeLabel: 'Ferramenta Comercial',
    badgeClass: 'badge-type-extra',
    title: 'Calculadora de Meta Diária do Vendedor / RCA',
    subtitle: 'Simulação e Ritmo Diário de Vendas',
    description: 'Calcule o ritmo necessário para atingir suas metas no mês com base em vendas atuais e dias úteis restantes.',
    actionLabel: 'Abrir Calculadora →',
    onSelect: () => {
      closeGlobalSearchModal();
      const modal = document.getElementById('calculatorModal');
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    },
    corpus: normalizeString('calculadora meta de vendas faturamento simulacao dias uteis rca vendedor atingimento saldo ritmo')
  });

  // 6. Portal RCA UniFort
  items.push({
    id: 'link-portal-rca',
    type: 'extra',
    badgeLabel: 'Portal Externo',
    badgeClass: 'badge-type-extra',
    title: 'Portal RCA UniFort (Indicadores & Comissões)',
    subtitle: 'Plataforma Comercial do Representante',
    description: 'Acesse indicadores de vendas, comissões, relatórios de faturamento e extrato de pedidos do representante.',
    actionLabel: 'Acessar Portal RCA ↗',
    onSelect: () => {
      window.open('https://unifort-ltda.github.io/portal-rca-unifort/#', '_blank');
    },
    corpus: normalizeString('portal rca vendas comissoes indicadores relatorios faturamento pedidos rca extrato clientes')
  });

  // 7. HotSales Versão Web
  items.push({
    id: 'link-hotsales-web',
    type: 'extra',
    badgeLabel: 'Sistema Online',
    badgeClass: 'badge-type-extra',
    title: 'HotSales Web (Acesso pelo Navegador)',
    subtitle: 'Emissão e Consulta de Pedidos Online',
    description: 'Acesse o sistema HotSales diretamente pelo navegador de internet no computador, tablet ou celular para emissão de pedidos.',
    actionLabel: 'Acessar HotSales Web ↗',
    onSelect: () => {
      window.open('https://webunifort.hotsales.com.br/#/login', '_blank');
    },
    corpus: normalizeString('hotsales web navegador login online pedidos estoque clientes sistema computador tablet')
  });

  // 8. Atualização do Aplicativo HotSales
  items.push({
    id: 'link-atualizar-app',
    type: 'extra',
    badgeLabel: 'Aplicativo Mobile',
    badgeClass: 'badge-type-extra',
    title: 'Como verificar e atualizar o aplicativo HotSales',
    subtitle: 'Google Play Store / Apple App Store',
    description: 'Mantenha o aplicativo HotSales sempre na versão mais recente para garantir estabilidade, novos recursos e sincronização sem falhas.',
    actionLabel: 'Atualizar na Loja ↗',
    onSelect: () => {
      window.open('https://play.google.com/store/apps/details?id=br.com.dynamicssales.dynamicssales&pcampaignid=web_share', '_blank');
    },
    corpus: normalizeString('atualizar aplicativo app hotsales loja play store google play app store download versao nova update')
  });

  return items;
}

function openGlobalSearchModal(initialQuery = '') {
  if (!globalSearchModal) return;
  globalSearchModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  currentGlobalSearchType = 'all';

  if (globalSearchInput) {
    globalSearchInput.value = initialQuery;
    setTimeout(() => {
      if (globalSearchInput) globalSearchInput.focus();
    }, 60);
  }
  if (globalClearSearchBtn) {
    globalClearSearchBtn.style.display = initialQuery ? 'block' : 'none';
  }

  // Atualizar pílulas de filtro
  document.querySelectorAll('.global-filter-pill').forEach(pill => {
    pill.classList.toggle('active', pill.getAttribute('data-type') === 'all');
  });

  renderGlobalSearchResults();
}

function closeGlobalSearchModal() {
  if (globalSearchModal) {
    globalSearchModal.style.display = 'none';
  }
  if ((!solutionModal || solutionModal.style.display === 'none') &&
      (!systemHelpMenuModal || systemHelpMenuModal.style.display === 'none') &&
      (!videoCategoriesModal || videoCategoriesModal.style.display === 'none') &&
      (!trainingDocsModal || trainingDocsModal.style.display === 'none') &&
      (!trainingEadModal || trainingEadModal.style.display === 'none') &&
      (!trainingHubModal || trainingHubModal.style.display === 'none')) {
    document.body.style.overflow = 'auto';
  }
}

function renderGlobalSearchResults() {
  if (!globalSearchResultsList) return;

  const rawQuery = globalSearchInput ? globalSearchInput.value.trim() : '';
  const query = normalizeString(rawQuery);
  const searchDialog = document.querySelector('.global-search-dialog');
  const searchBody = document.getElementById('globalSearchBody') || document.querySelector('.global-search-body');

  // Se o campo estiver vazio (sem assunto digitado), mantém o modal limpo e compacto
  if (!query) {
    globalSearchResultsList.innerHTML = '';
    if (globalSearchStatusBar) globalSearchStatusBar.style.display = 'none';
    if (searchBody) searchBody.style.display = 'none';
    if (searchDialog) searchDialog.classList.remove('has-results');
    return;
  }

  // Há assunto digitado: exibe o corpo de resultados e adiciona a classe has-results
  if (searchBody) searchBody.style.display = 'block';
  if (searchDialog) searchDialog.classList.add('has-results');

  const allItems = getGlobalSearchIndex();

  // Atualizar contadores das pílulas se existirem
  const countAll = allItems.length;
  const countAjuda = allItems.filter(i => i.type === 'ajuda').length;
  const countVideo = allItems.filter(i => i.type === 'video').length;
  const countDoc = allItems.filter(i => i.type === 'doc').length;
  const countEad = allItems.filter(i => i.type === 'ead').length;
  const countExtra = allItems.filter(i => i.type === 'extra').length;

  const cAllEl = document.getElementById('countGlobalAll');
  const cAjudaEl = document.getElementById('countGlobalAjuda');
  const cVideoEl = document.getElementById('countGlobalVideo');
  const cDocEl = document.getElementById('countGlobalDoc');
  const cEadEl = document.getElementById('countGlobalEad');
  const cExtraEl = document.getElementById('countGlobalExtra');

  if (cAllEl) cAllEl.textContent = countAll;
  if (cAjudaEl) cAjudaEl.textContent = countAjuda;
  if (cVideoEl) cVideoEl.textContent = countVideo;
  if (cDocEl) cDocEl.textContent = countDoc;
  if (cEadEl) cEadEl.textContent = countEad;
  if (cExtraEl) cExtraEl.textContent = countExtra;

  // Filtrar itens
  let filtered = allItems;
  if (currentGlobalSearchType !== 'all') {
    filtered = filtered.filter(i => i.type === currentGlobalSearchType);
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  filtered = filtered.filter(item => {
    return tokens.every(token => item.corpus.includes(token));
  });

  // Atualizar status bar
  if (globalSearchStatusBar && globalSearchSummaryText) {
    globalSearchStatusBar.style.display = 'flex';
    globalSearchSummaryText.innerHTML = `<strong>${filtered.length}</strong> resultado(s) encontrado(s) para "<strong>${escapeHtml(rawQuery)}</strong>"`;
  }

  if (filtered.length === 0) {
    globalSearchResultsList.innerHTML = `
      <div class="video-empty-state" style="padding: 24px 16px;">
        <div class="video-empty-icon" style="font-size: 2rem;">🔍</div>
        <h4 style="font-size: 1.05rem; margin-bottom: 6px;">Nenhum resultado encontrado</h4>
        <p style="font-size: 0.88rem; color: #64748b;">Não encontramos nada correspondente a "${escapeHtml(rawQuery)}". Tente buscar por termos como "login", "pedido", "sincronismo", "catálogo", "paquímetro" ou "meta".</p>
        <button type="button" class="btn-clean-filter" id="globalClearFilterActionBtn" style="margin-top: 12px; padding: 7px 18px; border-radius: 6px; background: #16375c; color: #fff; border: none; cursor: pointer; font-weight: 700;">Limpar Busca</button>
      </div>
    `;

    const clearBtn = document.getElementById('globalClearFilterActionBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (globalSearchInput) globalSearchInput.value = '';
        if (globalClearSearchBtn) globalClearSearchBtn.style.display = 'none';
        currentGlobalSearchType = 'all';
        renderGlobalSearchResults();
        if (globalSearchInput) globalSearchInput.focus();
      });
    }
    return;
  }

  globalSearchResultsList.innerHTML = filtered.map(item => renderGlobalResultCardHtml(item, query)).join('');
  attachGlobalCardClickEvents(filtered);
}

function renderGlobalResultCardHtml(item, query) {
  const displayTitle = highlightMatches(item.title, query);
  const displayDesc = highlightMatches(item.description, query);

  return `
    <div class="global-result-card" data-global-id="${item.id}">
      <div class="global-card-top-row">
        <span class="global-res-badge ${item.badgeClass}">${item.badgeLabel}</span>
        <span class="global-res-action-tag">${item.actionLabel}</span>
      </div>
      <h4 class="global-res-title">${displayTitle}</h4>
      <p class="global-res-desc">${displayDesc}</p>
    </div>
  `;
}

function attachGlobalCardClickEvents(items) {
  const itemMap = new Map(items.map(i => [i.id, i]));
  globalSearchResultsList.querySelectorAll('.global-result-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-global-id');
      const item = itemMap.get(id);
      if (item && typeof item.onSelect === 'function') {
        item.onSelect();
      }
    });
  });
}

function highlightMatches(text, query) {
  if (!text) return '';
  if (!query) return escapeHtml(text);
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return escapeHtml(text);

  let escaped = escapeHtml(text);
  tokens.forEach(tok => {
    if (tok.length < 2) return;
    try {
      const re = new RegExp(`(${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      escaped = escaped.replace(re, '<mark class="search-match">$1</mark>');
    } catch (e) {
      // Ignorar erros de regex
    }
  });
  return escaped;
}

// ==========================================================================
// FUNÇÕES DE AVALIAÇÃO EAD (LISTA DIRETA: NOME DO VÍDEO + LINK DE ACESSO)
// ==========================================================================
function openEadListModal() {
  if (trainingEadModal) {
    trainingEadModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (eadSearchInput) eadSearchInput.value = '';
    if (eadClearSearchBtn) eadClearSearchBtn.style.display = 'none';
    renderEadAssessmentsList();
  }
}

function closeEadListModal() {
  if (trainingEadModal) {
    trainingEadModal.style.display = 'none';
  }

  if ((!solutionModal || solutionModal.style.display === 'none') &&
      (!systemHelpMenuModal || systemHelpMenuModal.style.display === 'none') &&
      (!videoCategoriesModal || videoCategoriesModal.style.display === 'none') &&
      (!trainingDocsModal || trainingDocsModal.style.display === 'none') &&
      (!trainingHubModal || trainingHubModal.style.display === 'none')) {
    document.body.style.overflow = 'auto';
  }
}

function renderEadAssessmentsList() {
  if (!eadAssessmentsList) return;

  const query = eadSearchInput ? normalizeString(eadSearchInput.value) : '';
  const eadVideos = VIDEOS_DATA.filter(item => item.hasEad === true);

  const filtered = eadVideos.filter(item => {
    if (!query) return true;
    const titleMatch = normalizeString(item.title).includes(query);
    const descMatch = normalizeString(item.description).includes(query);
    const catMatch = normalizeString(item.categoryLabel).includes(query);
    return titleMatch || descMatch || catMatch;
  });

  if (filtered.length === 0) {
    eadAssessmentsList.innerHTML = `
      <div class="video-empty-state">
        <div class="video-empty-icon">📝</div>
        <h4>Nenhuma avaliação EAD encontrada</h4>
        <p>Não há avaliações ativas para o termo pesquisado.</p>
      </div>
    `;
    return;
  }

  eadAssessmentsList.innerHTML = filtered.map(item => {
    const isWatched = isEadVideoCompleted(item.id);
    let statusPill = '🔒 Vídeo Pendente (Assista para Liberar)';
    let statusStyle = 'background-color: #fee2e2; color: #b91c1c; font-weight: 800;';
    let btnText = 'Assistir Aula para Liberar ▶';

    if (isWatched) {
      statusPill = '🔓 Avaliação Disponível';
      statusStyle = 'background-color: #dcfce7; color: #16a34a; font-weight: 800;';
      btnText = 'Acessar Avaliação (Google Forms) 📝';
    }

    return `
      <div class="ead-assessment-item">
        <div class="ead-item-info">
          <div class="ead-item-tags">
            <span class="video-category-tag tag-${item.videoCategory}">${item.categoryLabel}</span>
            <span class="ead-item-status-pill" style="${statusStyle}">${statusPill}</span>
          </div>
          <h3 class="ead-item-title">${item.title}</h3>
          <p class="ead-item-desc">${item.description || 'Avaliação oficial no Google Forms sobre os conteúdos deste treinamento.'}</p>
        </div>
        <div class="ead-item-action">
          <button type="button" class="btn-start-ead" data-id="${item.id}" title="${btnText}">
            <span>${btnText}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  eadAssessmentsList.querySelectorAll('.btn-start-ead').forEach(btn => {
    btn.addEventListener('click', () => {
      const subjectId = btn.dataset.id;
      if (trainingEadModal) trainingEadModal.style.display = 'none';
      openEadSubjectForm(subjectId, true);
    });
  });
}

// ==========================================================================
// FUNÇÕES DA CENTRAL DE VÍDEOS & FORMULÁRIO EAD INTERATIVO
// ==========================================================================
function getEadVideoVersionKey(subjectId) {
  const item = VIDEOS_DATA.find(v => v.id === subjectId);
  const src = (item && (item.youtubeVideoEmbed || item.youtubeVideoUrl)) || '';
  const driveMatch = src.match(/\/d\/([\w-]+)/);
  const ytMatch = src.match(/(?:youtu\.be\/|embed\/|v\/|watch\?v=)([\w-]{11})/);
  const mediaId = driveMatch ? driveMatch[1] : (ytMatch ? ytMatch[1] : 'v1');
  return 'ead_video_watched_' + subjectId + '_' + mediaId;
}

function isEadVideoCompleted(subjectId) {
  if (!subjectId) return false;
  const key = getEadVideoVersionKey(subjectId);
  return localStorage.getItem(key) === 'true';
}

function markEadVideoAsCompleted(subjectId) {
  if (!subjectId) return;
  const key = getEadVideoVersionKey(subjectId);
  localStorage.setItem(key, 'true');

  // Limpa registros legados não-versionados para manter integridade
  try {
    localStorage.removeItem('ead_video_watched_' + subjectId);
  } catch (e) {}

  // Se o modal EAD estiver aberto no estado bloqueado, desbloqueia imediatamente
  if (activeEadSubjectId === subjectId) {
    showEadUnlockedState(subjectId);
  }

  // Atualiza botão do player em tela cheia se estiver aberto
  const playerJumpEadBtn = document.getElementById('playerJumpEadBtn');
  if (playerJumpEadBtn) {
    playerJumpEadBtn.innerHTML = '📝 Fazer EAD (Liberado ✓)';
    playerJumpEadBtn.style.background = '#059669';
    playerJumpEadBtn.style.borderColor = '#10b981';
  }

  // Re-renderiza a lista de avaliações se estiver aberta
  if (trainingEadModal && trainingEadModal.style.display === 'flex') {
    renderEadAssessmentsList();
  }
}

function getEadResult(subjectId) {
  try {
    const raw = localStorage.getItem('ead_result_' + subjectId);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveEadResult(subjectId, result) {
  try {
    localStorage.setItem('ead_result_' + subjectId, JSON.stringify(result));
  } catch (e) {}
}

function openVideoCategoriesModal(subjectId = null) {
  if (!videoCategoriesModal) return;

  if (subjectId) {
    openEadSubjectForm(subjectId);
  } else {
    backToVideosList();
  }

  videoCategoriesModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  if (videoSearchInput && document.activeElement === videoSearchInput) {
    videoSearchInput.blur();
  }
}

function closeVideoCategoriesModal() {
  if (videoCategoriesModal) {
    videoCategoriesModal.style.display = 'none';
    videoCategoriesModal.classList.remove('ead-mode');
    const dialog = videoCategoriesModal.querySelector('.training-modal-dialog');
    if (dialog) dialog.classList.remove('ead-fullscreen');
  }

  if (eadYtPoll) {
    clearInterval(eadYtPoll);
    eadYtPoll = null;
  }

  // Para vídeo bloqueado se estiver tocando
  const lockedIframe = document.getElementById('eadLockedVideoIframe');
  if (lockedIframe) lockedIframe.src = '';
  if (eadYtPlayer && typeof eadYtPlayer.stopVideo === 'function') {
    try { eadYtPlayer.stopVideo(); } catch (e) {}
  }

  // Limpa formulário Google Forms
  const eadIframe = document.getElementById('eadMainGoogleForms');
  if (eadIframe) eadIframe.src = '';

  if ((!solutionModal || solutionModal.style.display === 'none') &&
      (!systemHelpMenuModal || systemHelpMenuModal.style.display === 'none') &&
      (!trainingDocsModal || trainingDocsModal.style.display === 'none') &&
      (!trainingEadModal || trainingEadModal.style.display === 'none') &&
      (!trainingHubModal || trainingHubModal.style.display === 'none')) {
    document.body.style.overflow = 'auto';
  }
}

function openEadSubjectForm(subjectId, fromEadList = false) {
  const item = VIDEOS_DATA.find(v => v.id === subjectId) || VIDEOS_DATA[0];
  if (!item) return;

  if (item.hasEad === false) {
    backToVideosList();
    showToast('Este vídeo não possui avaliação EAD.');
    return;
  }

  activeEadSubjectId = item.id;
  openedFromEadList = fromEadList;

  // Atualiza o texto do botão voltar dentro do EAD
  const backBtnText = document.getElementById('eadBackBtnText');
  if (backBtnText) {
    backBtnText.textContent = fromEadList ? '← Voltar às Avaliações' : '← Voltar aos Vídeos';
  }

  // Expande o modal por completo (Fullscreen)
  if (videoCategoriesModal) {
    videoCategoriesModal.classList.add('ead-mode');
    const dialog = videoCategoriesModal.querySelector('.training-modal-dialog');
    if (dialog) dialog.classList.add('ead-fullscreen');
    videoCategoriesModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  if (eadActiveSubjectTitle) {
    eadActiveSubjectTitle.textContent = `Avaliação: ${item.title}`;
  }
  if (eadActiveSubjectBadge) {
    eadActiveSubjectBadge.textContent = item.categoryLabel;
    eadActiveSubjectBadge.className = `video-category-tag tag-${item.videoCategory}`;
  }

  // Oculta a lista de vídeos e os controles de filtro/pesquisa
  if (trainingViewVideos) {
    trainingViewVideos.classList.remove('active');
    trainingViewVideos.style.display = 'none';
  }
  if (trainingVideosControls) {
    trainingVideosControls.style.display = 'none';
  }

  // Exibe o painel do EAD
  if (trainingViewEad) {
    trainingViewEad.style.display = 'block';
    setTimeout(() => trainingViewEad.classList.add('active'), 10);
  }

  // Verifica status do vídeo: assistido ou bloqueado
  const isWatched = isEadVideoCompleted(item.id);

  if (!isWatched) {
    showEadLockedState(item.id);
  } else {
    showEadUnlockedState(item.id);
  }
}

let eadYtPlayer = null;
let eadYtPoll = null;

function setupEadLockedPlayer(subjectId) {
  const item = VIDEOS_DATA.find(v => v.id === subjectId) || VIDEOS_DATA[0];
  const lockedIframe = document.getElementById('eadLockedVideoIframe');
  const ytContainer = document.getElementById('eadEmbeddedYtPlayer');
  const statusBar = document.getElementById('eadLockStatusBar');
  if (!item) return;

  if (eadYtPoll) {
    clearInterval(eadYtPoll);
    eadYtPoll = null;
  }

  const isGoogleDrive = (item.youtubeVideoUrl && item.youtubeVideoUrl.includes('drive.google.com')) ||
                        (item.youtubeVideoEmbed && item.youtubeVideoEmbed.includes('drive.google.com'));

  if (isGoogleDrive) {
    if (ytContainer) {
      ytContainer.style.display = 'none';
      if (eadYtPlayer && typeof eadYtPlayer.stopVideo === 'function') {
        try { eadYtPlayer.stopVideo(); } catch (e) {}
      }
    }

    const driveIdMatch = (item.youtubeVideoUrl && item.youtubeVideoUrl.match(/\/d\/([\w-]+)/)) ||
                         (item.youtubeVideoEmbed && item.youtubeVideoEmbed.match(/\/d\/([\w-]+)/));
    const driveId = driveIdMatch ? driveIdMatch[1] : '1tWyEwL5hJVdpNgRtrYBrvCrOJWKq3GhS';

    if (lockedIframe) {
      lockedIframe.style.display = 'block';
      let driveSrc = item.youtubeVideoEmbed || item.youtubeVideoUrl || `https://drive.google.com/file/d/${driveId}/preview`;
      driveSrc = driveSrc.replace(/\/view(\?.*)?$/, '/preview');
      if (!driveSrc.includes('/preview')) {
        driveSrc = driveSrc.split('?')[0] + '/preview';
      }
      lockedIframe.src = driveSrc;
    }

    if (statusBar) {
      statusBar.innerHTML = `
        <div class="status-left">
          <span class="ead-status-pulse" style="background-color: #10b981;"></span>
          <span id="eadLockStatusText"><strong>Vídeo da Aula (Google Drive):</strong> Assista ao vídeo explicativo acima. Ao concluir seus estudos, clique no botão para desbloquear e iniciar a avaliação oficial.</span>
        </div>
        <button type="button" class="btn-ead-finish-watch" id="btnEadDriveFinish" title="Clique para liberar a avaliação após assistir ao vídeo">
          <span>✓ Já Assisti • Fazer Avaliação EAD</span>
        </button>
      `;
      const btnDriveFinish = document.getElementById('btnEadDriveFinish');
      if (btnDriveFinish) {
        btnDriveFinish.addEventListener('click', () => {
          handleVideoCompletion(subjectId);
        });
      }
    }
    return;
  }

  // Se for YouTube
  if (statusBar) {
    statusBar.innerHTML = `
      <div class="status-left">
        <span class="ead-status-pulse"></span>
        <span id="eadLockStatusText"><strong>Atenção:</strong> Assista ao vídeo explicativo até o final. A avaliação oficial será liberada e aberta automaticamente assim que o vídeo terminar.</span>
      </div>
      <button type="button" class="btn-ead-finish-watch" id="btnEadManualUnlock" title="Clique caso o vídeo já tenha chegado ao fim" style="display: none;">
        <span>✓ Já Finalizei o Vídeo • Liberar EAD</span>
      </button>
    `;
    const btnUnlock = document.getElementById('btnEadManualUnlock');
    if (btnUnlock) {
      btnUnlock.addEventListener('click', () => {
        handleVideoCompletion(subjectId);
      });
    }
  }

  // Salvaguarda: exibe o botão após 12 segundos para garantir que ninguém fique preso caso o navegador bloqueie eventos do YouTube
  setTimeout(() => {
    const btnUnlock = document.getElementById('btnEadManualUnlock');
    if (btnUnlock && !isEadVideoCompleted(subjectId)) {
      btnUnlock.style.display = 'inline-flex';
    }
  }, 12000);

  let ytId = 'Ki_7Dl3bs1k';
  if (item.youtubeVideoUrl) {
    const m = item.youtubeVideoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (m) ytId = m[1];
  } else if (item.youtubeVideoEmbed) {
    const m = item.youtubeVideoEmbed.match(/(?:embed\/|v\/)([\w-]{11})/);
    if (m) ytId = m[1];
  }

  if (window.YT && window.YT.Player) {
    if (lockedIframe) {
      lockedIframe.style.display = 'none';
      lockedIframe.src = '';
    }
    if (ytContainer) {
      ytContainer.style.display = 'block';
      if (eadYtPlayer && typeof eadYtPlayer.loadVideoById === 'function') {
        try {
          eadYtPlayer.loadVideoById(ytId);
          return;
        } catch (e) {}
      }
      ytContainer.innerHTML = '';
      const holder = document.createElement('div');
      ytContainer.appendChild(holder);
      try {
        eadYtPlayer = new YT.Player(holder, {
          videoId: ytId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            rel: 0,
            enablejsapi: 1,
            modestbranding: 1
          },
          events: {
            'onStateChange': function(event) {
              if (event.data === (window.YT?.PlayerState?.ENDED ?? 0)) {
                handleVideoCompletion(subjectId);
              }
            }
          }
        });

        // Polling contínuo para garantir detecção do fim do vídeo
        eadYtPoll = setInterval(() => {
          try {
            if (eadYtPlayer && typeof eadYtPlayer.getCurrentTime === 'function' && typeof eadYtPlayer.getDuration === 'function') {
              const cur = eadYtPlayer.getCurrentTime();
              const dur = eadYtPlayer.getDuration();
              if (dur > 0 && cur >= (dur - 2)) {
                handleVideoCompletion(subjectId);
                clearInterval(eadYtPoll);
              }
            }
          } catch (e) {}
        }, 1000);

      } catch (err) {
        if (lockedIframe) {
          lockedIframe.style.display = 'block';
          lockedIframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&enablejsapi=1`;
        }
      }
    }
  } else {
    if (ytContainer) ytContainer.style.display = 'none';
    if (lockedIframe) {
      lockedIframe.style.display = 'block';
      let embed = item.youtubeVideoEmbed || `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
      if (!embed.includes('enablejsapi=1')) {
        embed += (embed.includes('?') ? '&' : '?') + 'enablejsapi=1';
      }
      lockedIframe.src = embed;
    }
  }
}

window.onYouTubeIframeAPIReady = function() {
  const lockedState = document.getElementById('eadLockedState');
  if (lockedState && lockedState.style.display !== 'none' && activeEadSubjectId) {
    setupEadLockedPlayer(activeEadSubjectId);
  }
};

function showEadLockedState(subjectId) {
  const lockedState = document.getElementById('eadLockedState');
  const unlockedState = document.getElementById('eadUnlockedState');
  const resultState = document.getElementById('eadResultState');

  if (unlockedState) unlockedState.style.display = 'none';
  if (resultState) resultState.style.display = 'none';
  if (lockedState) lockedState.style.display = 'block';

  setupEadLockedPlayer(subjectId);
}

function showEadUnlockedState(subjectId) {
  const lockedState = document.getElementById('eadLockedState');
  const unlockedState = document.getElementById('eadUnlockedState');
  const lockedIframe = document.getElementById('eadLockedVideoIframe');

  if (lockedIframe) lockedIframe.src = '';
  if (eadYtPlayer && typeof eadYtPlayer.stopVideo === 'function') {
    try { eadYtPlayer.stopVideo(); } catch (e) {}
  }

  if (lockedState) lockedState.style.display = 'none';
  if (unlockedState) {
    unlockedState.style.display = 'block';
    setTimeout(() => {
      unlockedState.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  }

  const item = VIDEOS_DATA.find(v => v.id === subjectId) || VIDEOS_DATA[0];
  if (!item) return;

  const eadIframe = document.getElementById('eadMainGoogleForms');
  const eadExternalBtn = document.getElementById('eadOpenExternalFormsBtn');

  let formUrl = item.eadFormUrl || '';
  if (formUrl) {
    if (eadIframe) {
      eadIframe.src = formUrl;
    }
    if (eadExternalBtn) {
      eadExternalBtn.href = formUrl;
    }
  }
}

function backToVideosList() {
  activeEadSubjectId = null;

  // Para vídeo bloqueado se estiver tocando
  const lockedIframe = document.getElementById('eadLockedVideoIframe');
  if (lockedIframe) lockedIframe.src = '';

  // Limpa formulário Google Forms ao retornar
  const eadIframe = document.getElementById('eadMainGoogleForms');
  if (eadIframe) eadIframe.src = '';

  // Se a avaliação foi aberta a partir da lista direta de EADs, retorna para a lista de EADs
  if (openedFromEadList) {
    openedFromEadList = false;
    closeVideoCategoriesModal();
    openEadListModal();
    return;
  }

  // Restaura o modal para as dimensões padrão da lista de vídeos
  if (videoCategoriesModal) {
    videoCategoriesModal.classList.remove('ead-mode');
    const dialog = videoCategoriesModal.querySelector('.training-modal-dialog');
    if (dialog) dialog.classList.remove('ead-fullscreen');
  }

  if (trainingViewEad) {
    trainingViewEad.classList.remove('active');
    trainingViewEad.style.display = 'none';
  }

  if (trainingVideosControls) {
    trainingVideosControls.style.display = 'block';
  }

  if (trainingViewVideos) {
    trainingViewVideos.style.display = 'block';
    setTimeout(() => trainingViewVideos.classList.add('active'), 10);
  }

  updateVideoTabCounts();
  applyVideoFilter();
}

function updateVideoTabCounts() {
  const countAll = document.getElementById('videoCountAll');
  const countEadBadge = document.getElementById('videoCountEadBadge');
  const countHotsales = document.getElementById('videoCountHotsales');
  const countMarketing = document.getElementById('videoCountMarketing');
  const countLogistica = document.getElementById('videoCountLogistica');
  const countCredito = document.getElementById('videoCountCredito');
  const countInstitucional = document.getElementById('videoCountInstitucional');

  const eadVideosCount = VIDEOS_DATA.filter(v => v.hasEad === true).length;

  if (countAll) countAll.textContent = VIDEOS_DATA.length;
  if (countEadBadge) countEadBadge.textContent = eadVideosCount;
  if (countHotsales) countHotsales.textContent = VIDEOS_DATA.filter(v => v.videoCategory === 'hotsales').length;
  if (countMarketing) countMarketing.textContent = VIDEOS_DATA.filter(v => v.videoCategory === 'marketing').length;
  if (countLogistica) countLogistica.textContent = VIDEOS_DATA.filter(v => v.videoCategory === 'logistica').length;
  if (countCredito) countCredito.textContent = VIDEOS_DATA.filter(v => v.videoCategory === 'credito').length;
  if (countInstitucional) countInstitucional.textContent = VIDEOS_DATA.filter(v => v.videoCategory === 'institucional').length;
}

function applyVideoFilter() {
  const query = videoSearchInput ? videoSearchInput.value : '';
  const normalizedQuery = normalizeString(query);

  let filtered = VIDEOS_DATA.filter(item => {
    // 1. Filtro rápido "Somente com EAD"
    if (isOnlyEadFilterActive && !item.hasEad) {
      return false;
    }

    // 2. Filtro por categoria ativa nas abas
    if (currentVideoCategory !== 'all' && item.videoCategory !== currentVideoCategory) {
      return false;
    }

    // 3. Filtro por busca textual inteligente
    if (!normalizedQuery) return true;
    const titleMatch = normalizeString(item.title).includes(normalizedQuery);
    const descMatch = normalizeString(item.description).includes(normalizedQuery);
    const catMatch = normalizeString(item.categoryLabel).includes(normalizedQuery);
    const tagMatch = item.tags && item.tags.some(tag => normalizeString(tag).includes(normalizedQuery));

    return titleMatch || descMatch || catMatch || tagMatch;
  });

  renderVideoCardsList(filtered);
}

function renderVideoCardsList(videos) {

  if (!videoCardsList) return;

  if (videos.length === 0) {
    const isEadFilter = isOnlyEadFilterActive;
    videoCardsList.innerHTML = `
      <div class="video-empty-state">
        <div class="video-empty-icon">${isEadFilter ? '📝' : '📂'}</div>
        <h4>${isEadFilter ? 'Nenhum treinamento com avaliação EAD encontrado' : 'Nenhum vídeo disponível no momento'}</h4>
        <p>${isEadFilter ? 'Nenhum vídeo com avaliação EAD corresponde aos filtros aplicados.' : 'Os tutoriais desta categoria serão adicionados em breve.'}</p>
      </div>
    `;
    return;
  }

  videoCardsList.innerHTML = videos.map(item => `
    <div class="video-item-card" data-id="${item.id}" data-embed="${item.youtubeVideoEmbed}" data-url="${item.youtubeVideoUrl}" data-title="${item.title}" title="Clique para assistir: ${item.title}">
      <div class="video-card-thumb-area" style="background-image: url('${item.thumbnail}');">
        <div class="video-card-thumb-overlay"></div>
        <span class="video-category-tag tag-${item.videoCategory}">${item.categoryLabel}</span>
        <div class="video-play-pulse-btn" title="Assistir vídeo">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <polygon points="9.5,7.5 16.5,12 9.5,16.5" fill="#ffffff"/>
          </svg>
        </div>
      </div>
      <div class="video-item-info">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
      <div class="video-card-footer ${item.hasEad === false || !item.eadFormUrl || !item.eadFormUrl.trim() ? 'no-ead' : ''}">
        <span class="video-action-play">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          Assistir Aula ↗
        </span>
        ${(item.hasEad !== false && item.eadFormUrl && item.eadFormUrl.trim() !== '') ? `
          <button type="button" class="video-action-ead" data-action="ead" title="Fazer avaliação EAD deste treinamento sem precisar ver o vídeo">
            <span>Fazer EAD</span>
            <span>📝</span>
          </button>
        ` : ''}
      </div>
    </div>
  `).join('');

  videoCardsList.querySelectorAll('.video-item-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Se o usuário clicou diretamente no botão de Fazer EAD
      const eadBtn = e.target.closest('.video-action-ead');
      if (eadBtn) {
        e.stopPropagation();
        const subjectId = card.dataset.id;
        openEadSubjectForm(subjectId);
        return;
      }

      const embed = card.dataset.embed;
      const url = card.dataset.url;
      const title = card.dataset.title;
      window.openVideoModal(embed, url, title);
    });
  });

}

// 6. RENDERIZAÇÃO DOS CARDS NA PÁGINA PRINCIPAL
function renderCards() {
  if (!cardsGrid) return;
  cardsGrid.style.display = 'grid';
  cardsGrid.innerHTML = HELP_DATA.map(item => createCardHTML(item)).join('');
  
  document.querySelectorAll('.error-card').forEach(card => {
    card.addEventListener('click', () => {
      const itemId = card.dataset.id;
      openedFromMenu = false; // Aberto direto pelo card da tela inicial
      openModal(itemId);
    });
  });
}

function createCardHTML(item) {
  let previewHTML = '';

  if (item.previewType === 'dark-alert-preview') {
    previewHTML = `
      <div class="mini-app-preview">
        <div class="mini-dark-alert">
          <div class="mini-alert-header">
            <span class="mini-alert-icon-circle">!</span> ${item.alertTitle || 'Erro'}
          </div>
          <div class="mini-alert-body">
            ${item.alertMessage}
          </div>
          <div class="mini-alert-btn">Fechar</div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'info-alert-preview') {
    previewHTML = `
      <div class="mini-app-preview">
        <div class="mini-dark-alert">
          <div class="mini-alert-header mini-info-header">
            <span class="info-icon-rect">i</span> ${item.alertTitle || 'Informações'}
          </div>
          <div class="mini-alert-body">
            ${item.alertMessage}
          </div>
          <div class="mini-alert-btn-center">OK</div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'loading-preview') {
    previewHTML = `
      <div class="mini-app-preview">
        <div class="mini-loading-preview">
          <div class="loading-header">Por favor aguarde</div>
          <div class="loading-title">${item.previewText}</div>
          <div class="loading-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'login-alert-preview') {
    previewHTML = `
      <div class="mini-app-preview">
        <div class="mini-login-preview">
          <span class="login-tag-badge">${item.alertMessage}</span>
        </div>
      </div>
    `;
  } else if (item.previewType === 'checklist-card') {
    previewHTML = `
      <div class="mini-app-preview" style="background: #eef2ff; border-color: #c7d2fe;">
        <div style="font-size: 0.78rem; font-weight: 600; color: #3730a3; text-align: center;">
          📋 1. Loja &nbsp;&bull;&nbsp; 2. Atualizar
        </div>
      </div>
    `;
  } else if (item.previewType === 'nfe-boleto-preview') {
    previewHTML = `
      <div class="mini-app-preview mini-nfe-preview">
        <div class="mini-nfe-header">
          <span class="mini-nfe-tag">💡 DICA DO SISTEMA</span>
          <span class="mini-nfe-status">NFe & Boleto</span>
        </div>
        <div class="mini-nfe-body">
          <div class="mini-nfe-line"><strong>Pesquisar Pedido:</strong> Filtro Notas Emitidas</div>
          <div class="mini-nfe-line"><strong>Títulos dos Clientes:</strong> Boletos a Vencer / Vencidos</div>
        </div>
        <div class="mini-nfe-icons">
          <span class="nfe-icon-circle" title="Consultar">🔍</span>
          <span class="nfe-icon-circle" title="Status">🚩</span>
          <span class="nfe-icon-circle" title="Financeiro">💲</span>
          <span class="nfe-icon-circle" title="Duplicatas">📄</span>
          <span class="nfe-icon-circle nfe-icon-highlight" title="Download da Nota Fiscal (NFe)">📄👁️</span>
        </div>
      </div>
    `;
  } else if (item.previewType === 'order-status-preview') {
    previewHTML = `
      <div class="mini-app-preview" style="background: #fff5f5; border: 1px solid #fecaca; text-align: left; padding: 10px 12px; border-radius: 8px;">
        <div style="display: flex; justify-content: space-between; font-size: 0.78rem; font-weight: 700; color: #1e293b; margin-bottom: 4px;">
          <span>Pedido: 9999999</span>
          <span style="color: #0f172a;">R$ 99999,20</span>
        </div>
        <div style="font-size: 0.73rem; color: #475569; margin-bottom: 2px;">Cliente: UNIFORT HOTSALES</div>
        <div style="font-size: 0.74rem; font-weight: 700; color: #dc2626; margin-top: 5px; display: inline-block; background: #fee2e2; padding: 2px 6px; border-radius: 4px;">
          Status Hotsales: Erro ERP
        </div>
      </div>
    `;
  } else if (item.previewType === 'video-preview') {
    previewHTML = `
      <div class="mini-app-preview" style="background: #18181b; border: 1px solid #27272a; text-align: center; padding: 12px; border-radius: 8px; display: flex; align-items: center; justify-content: center; gap: 8px;">
        <svg viewBox="0 0 24 24" width="28" height="28" style="vertical-align: middle;">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#ff0000"/>
          <polygon points="9.545,8.432 15.818,12 9.545,15.568" fill="#ffffff"/>
        </svg>
        <span style="color: #ffffff; font-size: 0.82rem; font-weight: 600;">Vídeo Explicativo &bull; YouTube</span>
      </div>
    `;
  } else if (item.previewType === 'airplane-signal-preview') {
    previewHTML = `
      <div class="mini-app-preview" style="background: #0f172a; border: 1px solid #334155; padding: 10px; border-radius: 8px; text-align: center;">
        <div style="display: flex; align-items: center; justify-content: space-around; gap: 8px;">
          <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
            <img src="assets/modo_aviao_status.png" alt="Modo Avião" style="height: 38px; border-radius: 6px; border: 1px solid #ef4444; object-fit: contain;">
            <span style="font-size: 0.68rem; color: #fca5a5; font-weight: 600;">✈️ Modo Avião Ativo</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; gap: 3px;">
            <img src="assets/sinal_fraco_status.png" alt="Sinal Fraco" style="height: 38px; border-radius: 6px; border: 1px solid #f59e0b; object-fit: contain;">
            <span style="font-size: 0.68rem; color: #fcd34d; font-weight: 600;">📶 Sinal Fraco / H+</span>
          </div>
        </div>
      </div>
    `;
  }

  const bottomActionText = item.category === 'dica' ? 'Ver instruções passo a passo' : (item.category === 'video' ? 'Assistir ao vídeo tutorial' : 'Abrir solução passo a passo');

  return `
    <div class="error-card" data-id="${item.id}">
      <div class="card-top">
        <span class="card-badge ${item.badgeClass}">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p class="card-subtitle">${item.subtitle}</p>
        ${previewHTML}
      </div>
      <div class="card-bottom">
        <span>${bottomActionText}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </div>
  `;
}

// 7. ABRIR E FECHAR O MODAL DE SOLUÇÃO (COM RETORNO AUTOMÁTICO AO MENU DE OPÇÕES)
function openModal(id) {
  const item = HELP_DATA.find(x => x.id === id);
  if (!item || !solutionModal) return;

  if (modalCategory) {
    modalCategory.textContent = item.categoryLabel;
    modalCategory.className = `modal-badge ${item.badgeClass}`;
  }
  if (modalTitle) modalTitle.textContent = item.title;
  if (modalSubtitle) modalSubtitle.textContent = item.subtitle;
  if (modalNoticeText) modalNoticeText.textContent = item.problemNotice || 'Instruções recomendadas para solução deste erro.';

  if (modalVisualPreview) {
    const previewContent = createCardPreviewLarge(item);
    if (previewContent) {
      modalVisualPreview.style.display = 'block';
      modalVisualPreview.innerHTML = previewContent;
    } else {
      modalVisualPreview.style.display = 'none';
      modalVisualPreview.innerHTML = '';
    }
  }

  const causesSection = document.getElementById('causesSection');
  const causesContentBox = document.getElementById('causesContentBox');
  const causesToggleBtn = document.getElementById('causesToggleBtn');
  const causesStatusHint = document.getElementById('causesStatusHint');

  if (causesSection) {
    if (item.causes && item.causes.length > 0) {
      causesSection.style.display = 'block';
      causesSection.classList.remove('is-expanded');
      const causesList = document.getElementById('modalCausesList');
      if (causesList) {
        causesList.innerHTML = item.causes.map(c => `<li>${formatMarkdownText(c)}</li>`).join('');
      }
      // Inicia sempre recolhido/oculto conforme solicitado
      if (causesContentBox) {
        causesContentBox.style.display = 'none';
        causesContentBox.classList.remove('is-open');
      }
      if (causesToggleBtn) causesToggleBtn.setAttribute('aria-expanded', 'false');
      if (causesStatusHint) causesStatusHint.textContent = '(clique para ver)';
    } else {
      causesSection.style.display = 'none';
    }
  }

  const stepsSection = document.getElementById('stepsSection');
  if (stepsSection) {
    if (item.suggestions && item.suggestions.length > 0) {
      stepsSection.style.display = 'block';
      const stepsHeaderTitle = stepsSection.querySelector('h4');
      if (stepsHeaderTitle) {
        if (item.category === 'dica') {
          stepsHeaderTitle.innerHTML = '<span class="glowing-bulb">💡</span> Passo a Passo da Dica:';
        } else if (item.category === 'video') {
          stepsHeaderTitle.innerHTML = '<span class="glowing-bulb">🎥</span> Vídeo Tutorial:';
        } else {
          stepsHeaderTitle.innerHTML = '<span class="glowing-bulb">💡</span> Passo a Passo de Solução:';
        }
      }
      if (modalStepsList) {
        modalStepsList.innerHTML = item.suggestions.map((s, index) => `
          <li>
            <div class="step-num-pill">${index + 1}</div>
            <div class="step-text-content">${formatMarkdownText(s)}</div>
          </li>
        `).join('');
      }
    } else {
      stepsSection.style.display = 'none';
    }
  }

  const modalYoutubeBtn = document.getElementById('modalYoutubeBtn');
  if (modalYoutubeBtn) {
    if (item.youtubeVideoUrl || item.youtubeVideoEmbed) {
      modalYoutubeBtn.style.display = 'inline-flex';
      const isDrive = (item.youtubeVideoUrl && item.youtubeVideoUrl.includes('drive.google.com')) || 
                      (item.youtubeVideoEmbed && item.youtubeVideoEmbed.includes('drive.google.com'));
      const textSpan = modalYoutubeBtn.querySelector('span');
      if (textSpan) {
        textSpan.textContent = isDrive ? 'Assistir Vídeo ↗' : 'Assistir Vídeo ↗';
      }
      modalYoutubeBtn.onclick = (e) => {
        if (e) e.stopPropagation();
        window.openVideoModal(item.youtubeVideoEmbed, item.youtubeVideoUrl, item.title);
      };
    } else {
      modalYoutubeBtn.style.display = 'none';
      modalYoutubeBtn.onclick = null;
    }
  }

  const modalAppDownloadBanner = document.querySelector('.modal-app-download-banner');
  if (modalAppDownloadBanner) {
    if (item.showStoreBanner) {
      modalAppDownloadBanner.style.display = 'block';
    } else {
      modalAppDownloadBanner.style.display = 'none';
    }
  }

  solutionModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  const modalBody = solutionModal.querySelector('.modal-body');
  if (modalBody) modalBody.scrollTop = 0;
}

function closeModal() {
  if (solutionModal) solutionModal.style.display = 'none';

  // Se o modal de solução foi aberto a partir do menu, retorna ao menu de opções ao fechar!
  if (openedFromMenu) {
    openedFromMenu = false;
    openMenuModal();
  } else {
    document.body.style.overflow = 'auto';
  }
}

function createCardPreviewLarge(item) {
  if (item.previewType === 'dark-alert-preview') {
    return `
      <div class="large-alert-popup">
        <div class="large-alert-header">
          <span class="large-alert-icon-circle">!</span> ${item.alertTitle || 'Erro'}
        </div>
        <div class="large-alert-body">
          ${item.alertMessage}
        </div>
        <div class="large-alert-footer">
          Fechar
        </div>
      </div>
    `;
  } else if (item.previewType === 'info-alert-preview') {
    return `
      <div class="large-alert-popup">
        <div class="large-alert-header large-info-header">
          <span class="info-icon-rect-lg">i</span> ${item.alertTitle || 'Informações'}
        </div>
        <div class="large-alert-body" style="text-align: center; font-size: 0.98rem; padding: 22px 20px;">
          ${item.alertMessage}
        </div>
        <div class="large-alert-footer-center">
          OK
        </div>
      </div>
    `;
  } else if (item.previewType === 'loading-preview') {
    return `
      <div style="background: #fff; border: 1px solid #d1d5db; border-radius: 8px; padding: 20px; max-width: 380px; margin: 0 auto; text-align: center;">
        <div style="font-size: 0.85rem; color: #9ca3af; margin-bottom: 8px; border-bottom: 1px solid #f3f4f6; padding-bottom: 6px;">Por favor aguarde</div>
        <div style="font-size: 0.98rem; font-weight: 600; color: #374151; margin-bottom: 12px;">${item.previewText}</div>
        <div class="loading-dots" style="transform: scale(1.4);">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
  } else if (item.previewType === 'login-alert-preview') {
    return `
      <div style="background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; max-width: 380px; margin: 0 auto; text-align: center;">
        <div style="display: inline-block; background-color: #374151; color: #fff; padding: 8px 16px; border-radius: 6px; font-size: 0.88rem; font-weight: 500;">
          ${item.alertMessage}
        </div>
      </div>
    `;
  } else if (item.previewType === 'nfe-boleto-preview') {
    return `
      <div class="large-nfe-preview-box">
        <div class="nfe-preview-card">
          <div class="nfe-card-title">Pedido: 199999 <span class="nfe-card-date">(28/09/2026 17:13:59)</span></div>
          <div class="nfe-card-field"><strong>Cliente:</strong> Unifort HotSales LTDA</div>
          <div class="nfe-card-field"><strong>Cód. Cliente:</strong> 0000000001</div>
          <div class="nfe-card-field"><strong>NFe:</strong> 000000008 <span class="nfe-sep">/</span> <strong>Vlr Fat:</strong> R$ 3.000,00</div>
          <div class="nfe-card-field"><strong>Vendido e entregue por:</strong> UNIFORT LTDA</div>
          
          <div class="nfe-action-buttons-row">
            <div class="nfe-action-btn" title="Consultar detalhes">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0099ff" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><circle cx="11" cy="14" r="3"></circle><line x1="13.5" y1="16.5" x2="16.5" y2="19.5"></line></svg>
            </div>
            <div class="nfe-action-btn" title="Bandeira / Status">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0099ff" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
            </div>
            <div class="nfe-action-btn" title="Valores">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0099ff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="12" y1="7" x2="12" y2="17"></line><line x1="9" y1="9" x2="15" y2="9"></line><line x1="9" y1="13" x2="15" y2="13"></line></svg>
            </div>
            <div class="nfe-action-btn" title="Duplicatas">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0099ff" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="13" x2="15" y2="13"></line><line x1="9" y1="17" x2="13" y2="17"></line></svg>
            </div>
            <div class="nfe-action-btn nfe-action-btn-highlight" title="Baixar / Visualizar Nota Fiscal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0099ff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><circle cx="11" cy="14" r="3.5"></circle><circle cx="11" cy="14" r="1.5" fill="#0099ff"></circle></svg>
              <span class="nfe-pulse-badge">Emitir DANFE</span>
            </div>
          </div>
        </div>

        <div class="nfe-boleto-badge-callout">
          <div class="boleto-callout-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="7" y1="8" x2="11" y2="8"></line><line x1="7" y1="12" x2="13" y2="12"></line><line x1="7" y1="16" x2="17" y2="16"></line><circle cx="17" cy="9" r="2"></circle></svg>
          </div>
          <div class="boleto-callout-text">
            <strong>Títulos dos Clientes:</strong> menu para consulta e download de <strong>boletos a vencer ou já vencidos</strong>.
          </div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'order-status-preview') {
    return `
      <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; max-width: 420px; margin: 0 auto; box-shadow: 0 4px 14px rgba(0,0,0,0.08); text-align: left;">
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 12px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; color: #64748b; font-size: 0.78rem;">
          <span>Pesquisar por nº pedido ou nome do cliente</span>
          <span>🔍</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <div style="font-size: 0.95rem; font-weight: 700; color: #0f172a;">Pedido: 9999999 <span style="font-size: 0.78rem; font-weight: 400; color: #64748b;">(30/09/2026 10:37:48)</span></div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #0f172a;">R$ 99999,99</div>
        </div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>Cliente:</strong> UNIFORT HOTSALES</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>Cód. Cliente:</strong> 0000000001</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>NFe:</strong> 0000 / <strong>Vlr Fat:</strong> R$ 0,00</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>Vendido e entregue por:</strong> UNIFORT LTDA</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>Canal de Venda:</strong> Vendedor</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 3px;"><strong>Vendedor:</strong> UNIFORT HOTSALES</div>
        <div style="font-size: 0.82rem; color: #334155; margin-bottom: 5px;"><strong>Versão do sistema:</strong> APP:2.18.15</div>
        <div style="font-size: 0.88rem; font-weight: 700; color: #dc2626; margin-top: 8px; padding: 5px 10px; background: #fef2f2; border: 1px solid #fecaca; border-radius: 4px; display: inline-block;">
          Status Hotsales: Erro ERP
        </div>
        <div style="display: flex; gap: 12px; align-items: center; margin-top: 14px; padding-top: 10px; border-top: 1px dashed #e2e8f0;">
          <div style="width: 34px; height: 34px; border-radius: 50%; border: 1.6px solid #0099ff; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;" title="Detalhes">🔍</div>
          <div style="width: 34px; height: 34px; border-radius: 50%; border: 1.6px solid #0099ff; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;" title="Bandeira">🚩</div>
          <div style="width: 34px; height: 34px; border-radius: 50%; border: 1.6px solid #0099ff; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;" title="Financeiro">💲</div>
          <div style="width: 34px; height: 34px; border-radius: 50%; border: 1.6px solid #0099ff; display: flex; align-items: center; justify-content: center; font-size: 0.85rem;" title="Duplicatas">📄</div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'video-preview') {
    return `
      <div style="background: #09090b; border: 1px solid rgba(255,255,255,0.15); border-radius: 10px; padding: 16px; max-width: 440px; margin: 0 auto; text-align: center; box-shadow: 0 4px 18px rgba(0,0,0,0.4);">
        <div style="position: relative; width: 100%; border-radius: 8px; overflow: hidden; background: #000; padding: 22px 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,0.1); cursor: pointer;" onclick="window.openVideoModal('${item.youtubeVideoEmbed}', '${item.youtubeVideoUrl}')" title="Clique para assistir ao vídeo no YouTube">
          <svg viewBox="0 0 24 24" width="48" height="48" style="margin-bottom: 8px; filter: drop-shadow(0 2px 8px rgba(255,0,0,0.6));">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#ff0000"/>
            <polygon points="9.545,8.432 15.818,12 9.545,15.568" fill="#ffffff"/>
          </svg>
          <div style="color: #ffffff; font-size: 0.96rem; font-weight: 700; margin-bottom: 4px;">Uso do HotSales</div>
          <div style="color: #a1a1aa; font-size: 0.8rem;">Toque para assistir ao tutorial em tela cheia</div>
        </div>
      </div>
    `;
  } else if (item.previewType === 'airplane-signal-preview') {
    return `
      <div style="background: #0b1329; border: 1px solid rgba(255,255,255,0.18); border-radius: 12px; padding: 18px; max-width: 440px; margin: 0 auto; box-shadow: 0 8px 24px rgba(0,0,0,0.4);">
        <div style="text-align: center; margin-bottom: 12px;">
          <span style="display: inline-block; background: rgba(239, 68, 68, 0.2); border: 1px solid rgba(239, 68, 68, 0.4); color: #fca5a5; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;">
            ⚠️ Atenção aos Símbolos da Barra de Status
          </span>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
          <div style="background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(239, 68, 68, 0.5); border-radius: 8px; padding: 10px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <div style="font-size: 0.74rem; font-weight: 700; color: #ef4444; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
              <span>✈️</span> Modo Avião Ativo
            </div>
            <img src="assets/modo_aviao_status.png" alt="Modo Avião Ativo" style="width: 100%; max-width: 170px; border-radius: 6px; border: 1px solid rgba(239, 68, 68, 0.3); box-shadow: 0 2px 8px rgba(0,0,0,0.3); object-fit: contain;">
            <div style="font-size: 0.72rem; color: #cbd5e1; margin-top: 6px; line-height: 1.3;">
              Bloqueia todas as transmissões de internet.
            </div>
          </div>
          <div style="background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(245, 158, 11, 0.5); border-radius: 8px; padding: 10px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <div style="font-size: 0.74rem; font-weight: 700; color: #f59e0b; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
              <span>📶</span> Internet Fraca / H+
            </div>
            <img src="assets/sinal_fraco_status.png" alt="Sinal Fraco H+" style="width: 100%; max-width: 170px; border-radius: 6px; border: 1px solid rgba(245, 158, 11, 0.3); box-shadow: 0 2px 8px rgba(0,0,0,0.3); object-fit: contain;">
            <div style="font-size: 0.72rem; color: #cbd5e1; margin-top: 6px; line-height: 1.3;">
              Sem tráfego de dados suficiente para o app.
            </div>
          </div>
        </div>
        <div style="background: rgba(0, 136, 204, 0.15); border-left: 3px solid #00bcff; padding: 8px 12px; border-radius: 4px; font-size: 0.78rem; color: #e0f2fe; line-height: 1.4;">
          <strong>Indicação:</strong> Desative o Modo Avião nas configurações do smartphone e certifique-se de que o sinal de dados ou Wi-Fi esteja estável antes de utilizar o sistema.
        </div>
      </div>
    `;
  }
  return '';
}

// 8. PARSER DE MARKDOWN PARA CONVERTER NEGRITOS E LINKS INTERATIVOS
function formatMarkdownText(text) {
  if (!text) return '';
  
  let formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, (match, linkText, url) => {
    // Se for link interno para outro diagnóstico do sistema (ex: #cache-cleanup-guide)
    if (url.startsWith('#')) {
      const targetId = url.replace('#', '');
      return `<button type="button" class="inline-web-link internal-guide-link" onclick="openModal('${targetId}')" title="Abrir passo a passo de ${linkText}"><span class="link-icon">🧹</span> ${linkText} <span class="link-arrow">↗</span></button>`;
    }

    const isDirectLink = url.includes('webunifort.hotsales.com.br');
    const isStoreLink = url.includes('play.google.com') || url.includes('apps.apple.com');
    const isYoutubeLink = url.includes('youtube.com') || url.includes('youtu.be');
    
    let className = 'direct-web-link';
    if (isYoutubeLink) {
      className = 'inline-web-link youtube-web-link';
    } else if (isDirectLink || isStoreLink) {
      className = 'inline-web-link';
    }

    let icon = '🔗';
    if (isDirectLink) {
      icon = '🌐';
    } else if (isStoreLink) {
      icon = '📱';
    } else if (isYoutubeLink) {
      icon = '<svg viewBox="0 0 24 24" width="16" height="16" style="vertical-align: -2px; fill: #ff0000; margin-right: 3px;"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><polygon points="9.545,8.432 15.818,12 9.545,15.568" fill="#ffffff"/></svg>';
    }
    
    return `<a href="${url}" target="_blank" rel="noopener" class="${className}"><span class="link-icon">${icon}</span> ${linkText} <span class="link-arrow">↗</span></a>`;
  });

  return formatted;
}

// ==========================================================================
// 9. RECURSOS PROGRESSIVE WEB APP (PWA), INSTALAÇÃO & ATUALIZAÇÕES AUTOMÁTICAS
// ==========================================================================
var deferredInstallPrompt = null;
var swRegistration = null;
var isUpdateWaiting = false;

var pwaInstallBtn = null;
var pwaBottomBanner = null;
var pwaBannerInstallBtn = null;
var pwaBannerCloseBtn = null;
var pwaIosModal = null;
var pwaIosCloseBtn = null;
var pwaIosUnderstoodBtn = null;
var toastContainer = null;

// Elementos de Desinstalação e Fechamento
var pwaUninstallBtn = null;
var pwaUninstallModal = null;
var pwaUninstallCloseBtn = null;
var pwaUninstallCancelBtn = null;
var pwaUninstallConfirmBtn = null;
var pwaDismissBtn = null;

// Elementos da barra compacta de instalação na página principal
var siteAppInstallArea = null;
var siteAppCard = null;
var siteAppBadge = null;
var siteAppTitle = null;
var siteAppDesc = null;

function cachePwaElements() {
  pwaInstallBtn = document.getElementById('pwaInstallBtn');
  pwaBottomBanner = document.getElementById('pwaBottomBanner');
  pwaBannerInstallBtn = document.getElementById('pwaBannerInstallBtn');
  pwaBannerCloseBtn = document.getElementById('pwaBannerCloseBtn');
  pwaIosModal = document.getElementById('pwaIosModal');
  pwaIosCloseBtn = document.getElementById('pwaIosCloseBtn');
  pwaIosUnderstoodBtn = document.getElementById('pwaIosUnderstoodBtn');
  toastContainer = document.getElementById('toastContainer');
  
  // Elementos do fluxo de desinstalação e fechamento
  pwaUninstallBtn = document.getElementById('pwaUninstallBtn');
  pwaUninstallModal = document.getElementById('pwaUninstallModal');
  pwaUninstallCloseBtn = document.getElementById('pwaUninstallCloseBtn');
  pwaUninstallCancelBtn = document.getElementById('pwaUninstallCancelBtn');
  pwaUninstallConfirmBtn = document.getElementById('pwaUninstallConfirmBtn');
  pwaDismissBtn = document.getElementById('pwaDismissBtn');

  siteAppInstallArea = document.getElementById('siteAppInstallArea');
  siteAppCard = document.querySelector('.site-app-install-card');
  siteAppBadge = document.querySelector('.site-app-badge');
  siteAppTitle = document.querySelector('.site-app-title');
  siteAppDesc = document.querySelector('.site-app-desc');
}

// Detecção de ambiente iOS / Safari
function isIos() {
  const userAgent = window.navigator.userAgent ? window.navigator.userAgent.toLowerCase() : '';
  return /iphone|ipad|ipod/.test(userAgent);
}

// Detecção se já está instalado e rodando em modo standalone
function isAppStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || (window.navigator && window.navigator.standalone === true);
}

// Atualiza a interface quando uma nova versão do app estiver pronta para uso
function setAppUpdateReady(waitingWorker) {
  isUpdateWaiting = true;
  console.log('[PWA] Nova versão detectada e pronta para ativação!');

  if (siteAppCard) {
    siteAppCard.classList.add('update-available');
  }

  if (siteAppBadge) {
    siteAppBadge.className = 'site-app-badge badge-update';
    siteAppBadge.textContent = '⚡ NOVA ATUALIZAÇÃO DISPONÍVEL';
  }

  if (siteAppTitle) {
    siteAppTitle.textContent = 'Nova Versão da Universidade Unifort Disponível!';
  }

  if (siteAppDesc) {
    siteAppDesc.textContent = 'Uma versão atualizada com novidades e melhorias foi baixada. Toque no botão para recarregar o app com a nova versão agora.';
  }

  if (pwaInstallBtn) {
    pwaInstallBtn.className = 'btn-install-site-app btn-update-ready';
    pwaInstallBtn.title = 'Toque para atualizar o aplicativo agora';
    pwaInstallBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="23 4 23 10 17 10"></polyline>
        <polyline points="1 20 1 14 7 14"></polyline>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
      </svg>
      <span>⚡ Atualizar Aplicativo Agora</span>
    `;
  }

  // Notificação toast destacada e clicável para atualização imediata
  showUpdateToast();
}

// Aplica a atualização do Service Worker e recarrega a página
function applyAppUpdate() {
  if (swRegistration && swRegistration.waiting) {
    showToast('⚡ Aplicando atualização do aplicativo...');
    swRegistration.waiting.postMessage({ action: 'skipWaiting' });
    setTimeout(() => {
      window.location.reload(true);
    }, 450);
  } else {
    showToast('Recarregando com a versão mais recente...');
    window.location.reload(true);
  }
}

// Notificação toast destacada com clique para atualizar
function showUpdateToast() {
  if (!toastContainer) return;
  // Evita toasts duplicados de atualização
  if (document.getElementById('pwaUpdateToastNotification')) return;

  const toast = document.createElement('div');
  toast.id = 'pwaUpdateToastNotification';
  toast.className = 'pwa-toast';
  toast.style.cssText = 'background: linear-gradient(135deg, #021a44 0%, #03286b 100%); border: 1.5px solid #f59e0b; color: #ffffff; cursor: pointer; padding: 14px 18px; box-shadow: 0 8px 25px rgba(245, 158, 11, 0.45);';
  toast.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%;">
      <div>
        <div style="color: #fbbf24; font-weight: 800; font-size: 0.88rem; margin-bottom: 2px;">⚡ Nova Versão Disponível!</div>
        <div style="font-size: 0.82rem; color: #e2e8f0;">Toque aqui para atualizar o aplicativo agora.</div>
      </div>
      <button type="button" style="background: #f59e0b; color: #0f172a; border: none; padding: 6px 12px; border-radius: 6px; font-weight: 800; font-size: 0.8rem; cursor: pointer; flex-shrink: 0;">ATUALIZAR</button>
    </div>
  `;

  toast.addEventListener('click', applyAppUpdate);
  toastContainer.appendChild(toast);
}

// Configura o estado da interface caso o app já esteja instalado e atualizado
function setAppInstalledState() {
  if (isUpdateWaiting) return;

  // Se já estiver rodando como aplicativo na máquina (standalone), oculta a barra para manter o layout 100% limpo!
  if (isAppStandalone() && siteAppInstallArea) {
    siteAppInstallArea.style.display = 'none';
    return;
  }

  if (siteAppBadge) {
    siteAppBadge.textContent = 'APLICATIVO INSTALADO';
  }
  if (siteAppTitle) {
    siteAppTitle.textContent = 'Aplicativo Universidade Unifort';
  }
  if (siteAppDesc) {
    siteAppDesc.textContent = '— Toque para verificar atualizações';
  }

  if (pwaUninstallBtn) {
    pwaUninstallBtn.style.display = 'inline-flex';
  }

  if (pwaInstallBtn) {
    pwaInstallBtn.className = 'btn-install-site-app btn-installed';
    pwaInstallBtn.title = 'Toque para verificar se há atualizações';
    pwaInstallBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>✓ Atualizado (Verificar)</span>
    `;
  }
}

// Registro do Service Worker e monitoramento contínuo de novas versões
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  // Ao mudar de controlador (novo SW ativado), recarrega a página automaticamente
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        swRegistration = reg;
        console.log('[PWA] Service Worker registrado no escopo:', reg.scope);

        // Se já houver um worker em espera (waiting), sinaliza atualização disponível
        if (reg.waiting) {
          setAppUpdateReady(reg.waiting);
          return;
        }

        // Monitora novas versões encontradas
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                // Atualização detectada em relação à versão anterior
                setAppUpdateReady(newWorker);
              }
            }
          });
        });

        // Verifica imediatamente se há atualizações no servidor
        try {
          reg.update();
        } catch (_) {}
      })
      .catch((err) => {
        console.warn('[PWA] Falha no registro do Service Worker:', err);
      });
  });

  // Verifica atualizações sempre que o usuário retornar ao app / aba
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && swRegistration) {
      swRegistration.update().catch(() => {});
    }
  });
}

// Atualiza o visual do botão de instalação quando o evento PWA for capturado
function updatePwaInstallButtonState() {
  if (!isAppStandalone() && !isUpdateWaiting && pwaInstallBtn) {
    pwaInstallBtn.className = 'btn-install-site-app';
    pwaInstallBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      <span>Instalar App do Site</span>
    `;
  }
}

// Inicialização dos eventos de instalação do PWA
function initPwaInstall() {
  cachePwaElements();
  registerServiceWorker();

  // Se já capturamos o evento precocemente no carregamento inicial
  if (window._pwaDeferredPrompt && !deferredInstallPrompt) {
    deferredInstallPrompt = window._pwaDeferredPrompt;
  }

  // Se já estiver rodando em modo aplicativo standalone
  if (isAppStandalone()) {
    setAppInstalledState();
  } else {
    updatePwaInstallButtonState();
  }

  // Captura do evento beforeinstallprompt (Chrome, Edge, Android etc.)
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window._pwaDeferredPrompt = e;
    updatePwaInstallButtonState();

    // Exibe banner inferior se não tiver sido fechado nesta sessão
    if (!sessionStorage.getItem('pwa_banner_dismissed')) {
      setTimeout(() => {
        if (pwaBottomBanner && (deferredInstallPrompt || window._pwaDeferredPrompt) && !isAppStandalone()) {
          pwaBottomBanner.style.display = 'block';
        }
      }, 2500);
    }
  });

  // Ação ao clicar no botão principal (Instalação / Atualização / Verificação)
  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', handlePwaButtonClick);
  }

  // Ação ao clicar no botão do banner flutuante
  if (pwaBannerInstallBtn) {
    pwaBannerInstallBtn.addEventListener('click', handlePwaButtonClick);
  }

  // Fechar banner inferior
  if (pwaBannerCloseBtn) {
    pwaBannerCloseBtn.addEventListener('click', () => {
      if (pwaBottomBanner) pwaBottomBanner.style.display = 'none';
      sessionStorage.setItem('pwa_banner_dismissed', 'true');
    });
  }

  // Evento disparado quando o app é instalado com sucesso
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    window._pwaDeferredPrompt = null;
    setAppInstalledState();
    if (pwaBottomBanner) pwaBottomBanner.style.display = 'none';
    showToast('🎉 Parabéns! O aplicativo Universidade Unifort foi instalado com sucesso.');
  });

  // Ação de fechar a barra de instalação compacta
  if (pwaDismissBtn) {
    pwaDismissBtn.addEventListener('click', () => {
      if (siteAppInstallArea) siteAppInstallArea.style.display = 'none';
      sessionStorage.setItem('site_app_bar_dismissed', 'true');
    });
  }

  // Se já foi dispensada nesta sessão ou se já está rodando como app instalado, oculta a barra
  if (siteAppInstallArea) {
    if (sessionStorage.getItem('site_app_bar_dismissed') === 'true' || (isAppStandalone() && !isUpdateWaiting)) {
      siteAppInstallArea.style.display = 'none';
    }
  }

  // Ações de desinstalação do aplicativo
  if (pwaUninstallBtn) {
    pwaUninstallBtn.addEventListener('click', openUninstallModal);
  }
  if (pwaUninstallCloseBtn) {
    pwaUninstallCloseBtn.addEventListener('click', closeUninstallModal);
  }
  if (pwaUninstallCancelBtn) {
    pwaUninstallCancelBtn.addEventListener('click', closeUninstallModal);
  }
  if (pwaUninstallConfirmBtn) {
    pwaUninstallConfirmBtn.addEventListener('click', executeAppUninstall);
  }
  if (pwaUninstallModal) {
    pwaUninstallModal.addEventListener('click', (e) => {
      if (e.target === pwaUninstallModal) closeUninstallModal();
    });
  }

  // Fechar modal do iOS
  if (pwaIosCloseBtn) {
    pwaIosCloseBtn.addEventListener('click', closeIosModal);
  }
  if (pwaIosUnderstoodBtn) {
    pwaIosUnderstoodBtn.addEventListener('click', closeIosModal);
  }
  if (pwaIosModal) {
    pwaIosModal.addEventListener('click', (e) => {
      if (e.target === pwaIosModal) closeIosModal();
    });
  }

  // Fechar modal de ajuda de instalação geral
  const pwaInstallHelpModal = document.getElementById('pwaInstallHelpModal');
  const pwaInstallHelpCloseBtn = document.getElementById('pwaInstallHelpCloseBtn');
  const pwaInstallHelpOkBtn = document.getElementById('pwaInstallHelpOkBtn');
  if (pwaInstallHelpCloseBtn) {
    pwaInstallHelpCloseBtn.addEventListener('click', closePwaInstallHelpModal);
  }
  if (pwaInstallHelpOkBtn) {
    pwaInstallHelpOkBtn.addEventListener('click', closePwaInstallHelpModal);
  }
  if (pwaInstallHelpModal) {
    pwaInstallHelpModal.addEventListener('click', (e) => {
      if (e.target === pwaInstallHelpModal) closePwaInstallHelpModal();
    });
  }

  // Verificação de atalho na URL (?action=open-catalog)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('action') === 'open-catalog') {
    setTimeout(openMenuModal, 400);
  }
}

// Disparador inteligente do botão: Atualizar / Verificar / Instalar
function handlePwaButtonClick() {
  // CASO 1: Há uma atualização aguardando
  if (isUpdateWaiting) {
    applyAppUpdate();
    return;
  }

  // CASO 2: App já está instalado (ou em modo standalone) -> Funciona como botão de verificação/atualização
  if (isAppStandalone()) {
    showToast('🔍 Verificando se há atualizações no servidor...');
    if (swRegistration) {
      swRegistration.update()
        .then(() => {
          setTimeout(() => {
            if (!isUpdateWaiting) {
              showToast('✓ Seu aplicativo já está atualizado na versão mais recente!');
            }
          }, 1200);
        })
        .catch(() => {
          showToast('✓ Aplicativo em funcionamento na versão mais recente.');
        });
    } else {
      setTimeout(() => {
        showToast('✓ Seu aplicativo já está atualizado na versão mais recente!');
      }, 800);
    }
    return;
  }

  // CASO 3: Usuário ainda não instalou o aplicativo
  // Se for iOS (Safari), abre o guia ilustrado
  if (isIos()) {
    openIosModal();
    return;
  }

  // Se o navegador disponibilizou o prompt nativo de instalação
  const promptEvent = deferredInstallPrompt || window._pwaDeferredPrompt;
  if (promptEvent) {
    promptEvent.prompt();
    promptEvent.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        showToast('🎉 Instalando Universidade Unifort...');
      }
      deferredInstallPrompt = null;
      window._pwaDeferredPrompt = null;
      if (pwaBottomBanner) pwaBottomBanner.style.display = 'none';
    }).catch(() => {
      openPwaInstallHelpModal();
    });
  } else {
    // Se o evento nativo não estiver pronto ou disponível, abre o guia com instruções visuais claras
    openPwaInstallHelpModal();
  }
}

// Modal de Ajuda de Instalação (Guia passo a passo com alerta HTTPS)
function openPwaInstallHelpModal() {
  const modal = document.getElementById('pwaInstallHelpModal');
  const httpsAlert = document.getElementById('pwaHttpsAlertBox');
  if (httpsAlert) {
    const isSecure = window.isSecureContext || window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    httpsAlert.style.display = isSecure ? 'none' : 'block';
  }
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closePwaInstallHelpModal() {
  const modal = document.getElementById('pwaInstallHelpModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Modal de Desinstalação
function openUninstallModal() {
  if (pwaUninstallModal) {
    pwaUninstallModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeUninstallModal() {
  if (pwaUninstallModal) {
    pwaUninstallModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Execução da Desinstalação completa (Service Worker + Caches + Redefinição)
function executeAppUninstall() {
  closeUninstallModal();

  // Oculta a barra imediatamente da tela
  if (siteAppInstallArea) {
    siteAppInstallArea.style.display = 'none';
  }
  sessionStorage.setItem('site_app_bar_dismissed', 'true');

  showToast('🗑️ Desativando aplicativo e limpando caches...');

  const cleanups = [];

  // Desregistra todos os Service Workers
  if ('serviceWorker' in navigator) {
    cleanups.push(
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        return Promise.all(registrations.map(reg => reg.unregister()));
      }).catch(() => {})
    );
  }

  // Esvazia todos os caches do navegador
  if ('caches' in window) {
    cleanups.push(
      caches.keys().then((keys) => {
        return Promise.all(keys.map(k => caches.delete(k)));
      }).catch(() => {})
    );
  }

  Promise.all(cleanups).then(() => {
    try {
      sessionStorage.clear();
    } catch (_) {}

    showToast('✓ Caches limpos! Para remover o ícone do Windows: clique nos 3 pontinhos (...) no canto superior da janela > "Desinstalar Universidade Unifort".', 8000);

    setTimeout(() => {
      window.location.reload(true);
    }, 2400);
  }).catch(() => {
    showToast('✓ Caches desinstalados. Recarregando...');
    setTimeout(() => window.location.reload(true), 1200);
  });
}

function openIosModal() {
  if (pwaIosModal) {
    pwaIosModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeIosModal() {
  if (pwaIosModal) {
    pwaIosModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Notificação visual toast
function showToast(message, duration = 4000) {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'pwa-toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, duration);
}


// ==========================================================================
// INICIALIZAÇÃO DE EVENTOS DO NOVO LAYOUT CORPORATIVO (FIEL AO ANEXO)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Navegação Header e Hero
  const navHomeBtn = document.getElementById('navHomeBtn');
  const navDicasBtn = document.getElementById('navDicasBtn');
  const navTreinamentosBtn = document.getElementById('navTreinamentosBtn');
  const navVideosBtn = document.getElementById('navVideosBtn');
  const navDocsBtn = document.getElementById('navDocsBtn');
  const navCalcBtn = document.getElementById('navCalcBtn');
  const navFiliaisBtn = document.getElementById('navFiliaisBtn');
  const navDivulgacoesBtn = document.getElementById('navDivulgacoesBtn');

  const headerSearchBtn = document.getElementById('headerSearchBtn');
  const headerProfileBtn = document.getElementById('headerProfileBtn');
  const heroStartBtn = document.getElementById('heroStartBtn');
  const heroExploreBtn = document.getElementById('heroExploreBtn');
  const quickDocsBtn = document.getElementById('quickDocsBtn');
  const quickCalcBtn = document.getElementById('quickCalcBtn');

  // Menu Mobile
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  // Novos Modais
  const calculatorModal = document.getElementById('calculatorModal');
  const calculatorCloseBtn = document.getElementById('calculatorCloseBtn');
  const filiaisModal = document.getElementById('filiaisModal');
  const filiaisCloseBtn = document.getElementById('filiaisCloseBtn');
  const divulgacoesModal = document.getElementById('divulgacoesModal');
  const divulgacoesCloseBtn = document.getElementById('divulgacoesCloseBtn');
  const profileModal = document.getElementById('profileModal');
  const profileCloseBtn = document.getElementById('profileCloseBtn');

  // Funções Auxiliares de Abertura / Fechamento dos Novos Modais
  function openCustomModal(modal) {
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeCustomModal(modal) {
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  // Eventos de Fechamento
  if (calculatorCloseBtn) calculatorCloseBtn.addEventListener('click', () => closeCustomModal(calculatorModal));
  if (filiaisCloseBtn) filiaisCloseBtn.addEventListener('click', () => closeCustomModal(filiaisModal));
  if (divulgacoesCloseBtn) divulgacoesCloseBtn.addEventListener('click', () => closeCustomModal(divulgacoesModal));
  if (profileCloseBtn) profileCloseBtn.addEventListener('click', () => closeCustomModal(profileModal));

  // Fechar ao clicar no backdrop
  [calculatorModal, filiaisModal, divulgacoesModal, profileModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCustomModal(modal);
      });
    }
  });

  // Abertura dos Modais e Links da Navbar
  if (navHomeBtn) {
    navHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (navDicasBtn) {
    navDicasBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openMenuModal();
    });
  }

  if (navTreinamentosBtn) {
    navTreinamentosBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openTrainingHubModal();
    });
  }

  if (navVideosBtn) {
    navVideosBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openVideoCategoriesModal();
    });
  }

  if (navDocsBtn) {
    const navDocsDropdownItem = document.getElementById('navDocsDropdownItem');
    navDocsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (navDocsDropdownItem) {
        navDocsDropdownItem.classList.toggle('dropdown-open');
      }
    });

    document.addEventListener('click', (e) => {
      if (navDocsDropdownItem && !navDocsDropdownItem.contains(e.target)) {
        navDocsDropdownItem.classList.remove('dropdown-open');
      }
    });
  }

  if (navCalcBtn) {
    navCalcBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCustomModal(calculatorModal);
    });
  }

  if (navFiliaisBtn) {
    navFiliaisBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCustomModal(filiaisModal);
    });
  }

  if (navDivulgacoesBtn) {
    navDivulgacoesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCustomModal(divulgacoesModal);
    });
  }

  // Botões de Ação do Topo (Busca Geral Coringa & Perfil)
  if (headerSearchBtn) {
    headerSearchBtn.addEventListener('click', () => {
      openGlobalSearchModal();
    });
  }

  if (headerProfileBtn) {
    headerProfileBtn.addEventListener('click', () => {
      openCustomModal(profileModal);
    });
  }

  // Botões do Hero
  if (heroStartBtn) {
    heroStartBtn.addEventListener('click', () => {
      openTrainingHubModal();
    });
  }

  if (heroExploreBtn) {
    heroExploreBtn.addEventListener('click', () => {
      openMenuModal();
    });
  }

  // Cards de Acesso Rápido
  if (quickDocsBtn) {
    quickDocsBtn.addEventListener('click', () => {
      openDocsModal();
    });
  }

  if (quickCalcBtn) {
    quickCalcBtn.addEventListener('click', () => {
      openCustomModal(calculatorModal);
    });
  }

  // Menu Mobile Drawer Toggle
  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileNavDrawer.classList.toggle('is-open');
    });

    // Ações dos links no menu mobile
    mobileNavDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        mobileNavDrawer.classList.remove('is-open');
        const action = link.dataset.action;
        if (action === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        else if (action === 'dicas') openMenuModal();
        else if (action === 'treinamentos') openTrainingHubModal();
        else if (action === 'videos') openVideoCategoriesModal();
        else if (action === 'docs') openDocsModal();
        else if (action === 'calc') openCustomModal(calculatorModal);
        else if (action === 'rca') window.open('https://unifort-ltda.github.io/portal-rca-unifort/#', '_blank');
        else if (action === 'hotsales') window.open('https://webunifort.hotsales.com.br/#/login', '_blank');
        else if (action === 'filiais') openCustomModal(filiaisModal);
        else if (action === 'divulgacoes') openCustomModal(divulgacoesModal);
      });
    });
  }

  // 2. Lógica da Calculadora de Meta
  const btnCalcularMeta = document.getElementById('btnCalcularMeta');
  if (btnCalcularMeta) {
    btnCalcularMeta.addEventListener('click', calcularMetaVendas);
  }

  function calcularMetaVendas() {
    const meta = parseFloat(document.getElementById('calcMetaTotal')?.value) || 0;
    const vendas = parseFloat(document.getElementById('calcVendasAtuais')?.value) || 0;
    const diasTotais = parseInt(document.getElementById('calcDiasTotais')?.value) || 0;
    const diasTrab = parseInt(document.getElementById('calcDiasTrabalhados')?.value) || 0;

    const atingimento = meta > 0 ? (vendas / meta) * 100 : 0;
    const saldo = Math.max(0, meta - vendas);
    const diasRestantes = Math.max(0, diasTotais - diasTrab);
    const metaDiaria = diasRestantes > 0 ? saldo / diasRestantes : 0;
    const mediaAtual = diasTrab > 0 ? vendas / diasTrab : 0;
    const projecao = vendas + (mediaAtual * diasRestantes);
    const percProjecao = meta > 0 ? (projecao / meta) * 100 : 0;

    const resAtingimento = document.getElementById('resAtingimento');
    const resSaldoRestante = document.getElementById('resSaldoRestante');
    const resDiasRestantes = document.getElementById('resDiasRestantes');
    const resMetaDiaria = document.getElementById('resMetaDiaria');
    const resProjecao = document.getElementById('resProjecao');

    const fmtBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    if (resAtingimento) resAtingimento.textContent = atingimento.toFixed(1).replace('.', ',') + '%';
    if (resSaldoRestante) resSaldoRestante.textContent = fmtBRL(saldo);
    if (resDiasRestantes) resDiasRestantes.textContent = diasRestantes + ' dias úteis';
    if (resMetaDiaria) resMetaDiaria.textContent = fmtBRL(metaDiaria) + ' / dia';
    if (resProjecao) resProjecao.textContent = fmtBRL(projecao) + ' (' + percProjecao.toFixed(1).replace('.', ',') + '%)';
  }
});
