# Tarefas

PWA de tarefas, notas e escrita com S Pen. Publicado em https://azurewolf84.github.io/Tarefas-App/

## Onde ficam os dados

No navegador de cada aparelho (IndexedDB). Saem do aparelho somente:

| Recurso | O que é enviado |
|---|---|
| Ditado por voz | áudio, para o reconhecimento de voz do Google |
| Google Agenda (opcional) | título, data, hora e "concluída" das tarefas com prazo |
| Sincronização do Azure Den (opcional) | tarefas, categorias, notas e modelos, criptografados |

## Ativar o Google Agenda

1. Em console.cloud.google.com, crie um projeto e ative a **Google Calendar API**.
2. Em **Google Auth Platform**, use público "Externo", em teste, e inclua seu e-mail como usuário de teste.
3. Crie um cliente do tipo **Aplicativo da Web**, com a origem JavaScript `https://azurewolf84.github.io`.
4. No app, em **Ajustes > Google Agenda**, cole o **Client ID** (nunca o client secret) e toque em **Conectar e sincronizar**.

Repita o passo 4 em cada aparelho. A sincronização só ocorre com o app aberto.

## Registro de Trabalhos

No mesmo navegador, os dois apps se atualizam sozinhos, só para as categorias escolhidas no Registro. Em navegadores diferentes, use **Importar backup** aqui com o arquivo "mudancas-para-tarefas" e, lá, importe o backup deste app.

## Publicação

Ao mudar os arquivos, troque o nome `CACHE` em `sw.js` para os aparelhos receberem a versão nova.
