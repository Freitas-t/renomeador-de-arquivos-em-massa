function removerCopiaDeDosArquivos() {
  const PASTA_ID = 'ID_DA_PASTA_AQUI';
  const TRECHO_PARA_REMOVER = 'Cópia de ';

  const pasta = DriveApp.getFolderById(PASTA_ID);
  const arquivos = pasta.getFiles();

  let renomeados = 0;

  while (arquivos.hasNext()) {
    const arquivo = arquivos.next();
    const nomeAtual = arquivo.getName();

    if (nomeAtual.startsWith(TRECHO_PARA_REMOVER)) {
      const novoNome = nomeAtual.substring(TRECHO_PARA_REMOVER.length).trim();

      if (novoNome) {
        arquivo.setName(novoNome);
        renomeados++;
        Logger.log(`${nomeAtual} → ${novoNome}`);
      }
    }
  }

  Logger.log(`Total de arquivos renomeados: ${renomeados}`);
}