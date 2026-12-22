# Renomeador de Arquivos em Massa

Automação desenvolvida em Google Apps Script para renomeação em massa de arquivos no Google Drive.

## Contexto

Durante a duplicação manual de arquivos entre pastas, o Google Drive acrescentava o prefixo `Cópia de ` aos nomes dos arquivos.

Em pastas com grandes volumes de arquivos, a remoção manual desse prefixo consumia horas de trabalho. A automação foi desenvolvida para eliminar essa atividade repetitiva.

## Funcionalidades

- Renomeação em massa de arquivos.
- Remoção de prefixos configuráveis.
- Preservação dos arquivos que não possuem o prefixo informado.
- Validação para evitar nomes vazios.
- Registro dos nomes anteriores e posteriores.
- Contabilização dos arquivos renomeados.

## Como utilizar

1. Adicione o arquivo `codigo.gs` a um projeto no Google Apps Script.
2. Configure o ID da pasta em `PASTA_ID`.
3. Defina o prefixo em `TRECHO_PARA_REMOVER`.
4. Execute a função `removerCopiaDeDosArquivos()`.

A execução atua diretamente nos arquivos da pasta informada, sem percorrer subpastas. Confira o ID e o prefixo antes de executar.

## Tecnologias

- JavaScript
- Google Apps Script
- Google Drive — DriveApp

## Status

Desenvolvido em julho de 2026 e utilizado em ambiente corporativo.
