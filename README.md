# Controle de Frota — MK Audiovisual

Sistema simples e rápido para o funcionário de rua: pega o veículo, faz o
checklist falando ou com o dedo, o sistema marca a saída com hora e
localização; para entregar, aperta "Entregue" e passa a chave para o próximo
motorista, que faz o checklist dele.

- **Site (depois de publicar):** https://mk-audiovisual.github.io/controle-de-frota/
- **Repo de publicação:** `mk-audiovisual/controle-de-frota` (branch `main`)
- **Código do sistema (Central):** `controle-de-frota`
- **Banco:** Supabase projeto `central-uso-mk` (tabelas `ft_vehicles`,
  `ft_checklists`, `ft_handovers` + `exp_exclusoes` compartilhada)

## Como usar (funcionário)

1. Abra o aplicativo e entre com seu usuário e senha (login da Central).
   Se não houver nenhum login criado para o sistema, ele abre direto.
2. Toque no veículo que vai pegar → **Fazer checklist de retirada**.
3. Para cada item (pneu, paralama, farol, freio, óleo, água, lataria,
   vidros, luzes, estepe, documentos, limpeza):
   - **Fale:** aperte o 🎤 do item e diga, por exemplo, "pneu ok" ou
     "farol com defeito". Ou aperte "Falar o checklist inteiro" e vá
     falando item por item.
   - **Toque:** toque no item para marcar ok → com defeito → não verificado.
   - Se marcar com defeito, escreva rapidinho o que é (ex.: "lente trincada").
4. Toque em **Concluir e registrar saída**: o sistema grava a hora e a
   localização de onde você está. O veículo fica "em uso" com você.
5. Para entregar: abra o veículo em uso e toque em **Entregue**, escolha
   para quem você está passando a chave. O próximo motorista abre o
   veículo e faz o **checklist de recebimento** dele.
6. **Histórico:** toque num veículo para ver todos os checklists — quem
   pegou, quando saiu, quando entregou e os defeitos anotados.

## Configurações

- Editar a lista de itens do checklist (adicionar, renomear ou remover).
- Ver o estado da sincronização e tocar em **Sincronizar agora**.
- Cadastrar, editar e excluir veículos (excluir pede confirmação e fica
  registrado na Central, na aba de exclusões).

## Instalação (PWA)

- **Android (Chrome):** abra o site, toque em "Instalar na tela inicial"
  (ou no menu ⋮ → "Instalar aplicativo").
- **iPhone (Safari):** toque em Compartilhar → "Adicionar à Tela de Início".
- Depois de instalado, o botão de instalar some sozinho.

## Login e permissões

- Os logins são criados **só na Central de Uso MK** (não há criação de
  login dentro do aplicativo). O administrador (Claudinho) cria o login e
  marca o sistema `controle-de-frota` para a pessoa.
- Sessão de 12 horas. "Esqueci a senha" grava um pedido que o
  administrador aprova na Central.
- Cada checklist guarda quem fez (nome e login), então dá para saber
  exatamente quem pegou e quem entregou cada veículo.

## Sincronização

- Funciona offline: o checklist é salvo no aparelho e enviado quando a
  internet voltar (sincronização automática a cada 60 segundos + botão
  "Sincronizar agora").
- Se dois aparelhos mudarem o mesmo registro, vale a última escrita.
- Proteção: um aparelho em branco nunca apaga os dados do banco — ele
  baixa primeiro.

## Ditado por voz — como funciona e o limite

- Usa o reconhecimento de voz do próprio aparelho/navegador, em português.
- O sistema entende frases como "pneu ok", "paralama com defeito",
  "farol bom", "freio ruim", "estepe furado". Palavras de ok: ok, bom, boa,
  certo, beleza, tudo certo. Palavras de defeito: defeito, ruim, quebrado,
  furado, amassado, vazando, sem.
- Se você falar só "ok" ou só "com defeito" sem dizer o item, vale para o
  item que estiver aberto/selecionado na hora.
- **Limite honesto:** o ditado precisa de internet. No iPhone/Safari o
  ditado pode não funcionar — nesse caso o botão do microfone some e o
  checklist continua funcionando 100% com o dedo, sem quebrar nada.
- A localização da saída/entrega também precisa de permissão: se você
  negar, o sistema registra a saída sem localização e avisa.

## Banco de dados (instalação)

1. Abra o painel do Supabase (projeto `central-uso-mk`) → SQL Editor →
   New query.
2. Cole o arquivo `schema-controle-de-frota.sql` inteiro e clique em Run.
3. Confira: as tabelas `ft_vehicles`, `ft_checklists` e `ft_handovers`
   passam a existir (a `exp_exclusoes` já existe e não muda).
4. Registre o sistema na tabela `sistemas` da Central (código
   `controle-de-frota`, nome "Controle de Frota", URL do site) para ele
   aparecer no criar login da Central.

## Arquivos

| Arquivo | O quê |
|---|---|
| `index.html` | Aplicativo completo |
| `sw.js` | Service worker v1 (`controle-frota-v1`) |
| `manifest.json` / `manifest.webmanifest` | Manifesto PWA |
| `icon-192.png`, `icon-512.png`, `icon-180.png`, `icon-152.png`, `icon-144.png` | Ícones MK dourado sobre preto |
| `schema-controle-de-frota.sql` | Tabelas do banco |
| `README.md` | Este arquivo |

## Limites honestos

- O ditado por voz precisa de internet e pode não funcionar no iPhone.
- A localização depende da permissão do aparelho; sem ela, a saída fica
  sem localização (mas com hora certa).
- O aplicativo é uma trava de uso para equipe pequena, não segurança de
  nível bancário.
- Cada sincronização baixa até 1000 linhas por tabela; o histórico cresce
  com o uso e um dia pode precisar de paginação (igual aos outros sistemas).

## Crédito

Desenvolvido por Claudinho Maceió.
