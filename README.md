# Pianomaps

Pianos, escolas de piano e lojas de pianos de todo o mundo, com contas, modo de convidado, música clássica e confirmação pela comunidade.

## Instalar (por esta ordem)
1. **Supabase → SQL Editor → New query:** cola o `supabase-migracao.sql` inteiro e carrega em **Run**. Não apaga contas e pode ser corrido as vezes que quiseres. Tem de ser corrido outra vez sempre que recebes uma versão nova.
2. **Supabase → Authentication → Sign In / Providers:**
   - **Email:** desliga **Confirm email**.
   - **Allow anonymous sign-ins:** **liga** (é isto que faz funcionar o modo de convidado).
   - Opcional mas recomendado: em *Authentication → Attack Protection* ativa um CAPTCHA (Turnstile ou hCaptcha) para impedir robôs de criarem convidados em massa.
3. **Supabase → Authentication → URL Configuration:** `https://topsbusinesspt-lab.github.io/pianomaps/` em *Site URL* e *Redirect URLs*.
4. **GitHub:** descompacta o zip, entra na pasta e carrega tudo (incluindo `assets` e `icons`) em *Add file → Upload files → Commit changes*. Abre o site numa janela anónima.
5. **Conta do dono:** entra (ou cria conta) com o email **franciscodellazaro.eec@gmail.com**.

## Modo de convidado
Quem toca em "+ Adicionar piano" sem conta vê, além de entrar ou criar conta, o botão **Continuar como convidado**. Recebe um nome **Termo + número** (ex.: Termo48213) e pode **adicionar pianos** (até 5) sem criar conta.
Um convidado **não pode** confirmar ("Isto é verdade?"), avaliar, comentar nem marcar visitas: isso pede conta (assim ninguém falsifica as 10 confirmações com convidados). Pode criar conta a qualquer momento no menu (**Criar conta**) e **fica com os pianos que já tinha adicionado**.
Atenção: o convidado vive no navegador. Se terminar sessão ou limpar os dados do navegador sem criar conta, perde o acesso aos pianos que adicionou (eles continuam no mapa).
Os convidados aparecem com a etiqueta "Convidado" no painel de admin e podem ser eliminados lá.

## O dono / administrador
É a conta com o email **franciscodellazaro.eec@gmail.com** (decidido pelo servidor, não se pode ativar à mão). Chama-se sempre **Francisco Lázaro**. No **menu da conta** (botão no canto superior direito) aparece **Painel de admin**: verificar pianos (ficam verdes logo), verificar todos, editar e eliminar qualquer piano, apagar comentários, ver todas as contas com email, editar contas e eliminar contas.
**Se o Painel de admin não aparece ou não funciona:**
1. Abre o menu da conta e olha para o fundo: deve dizer `Pianomaps · v9 · admin`. Se não tiver `v9`, o site ainda é uma versão antiga em cache (usa uma janela anónima e confirma que fizeste o *Commit changes*).
2. Se tiver `v9` mas sem `admin`, o menu mostra um aviso a dizer que é a conta do dono mas o admin não está ativo: corre outra vez o `supabase-migracao.sql` (passo 1) e toca em *Tentar de novo*.
3. Se o email que aparece no menu não for `franciscodellazaro.eec@gmail.com`, estás numa conta diferente.
4. Se a aba Contas mostrar um erro, o texto do erro diz o que falta (quase sempre: correr o SQL).

## Tipos de local
Piano, **Escola de piano** e **Loja de pianos**, cada um com o seu símbolo no pino (teclas, capelo, saco de loja). Vermelho = por confirmar; verde = confirmado (10 contas disseram "Sim" ou o dono verificou). Na legenda do mapa, toca num tipo para esconder ou mostrar.

## Contas antigas
Não são apagadas. Na primeira entrada, uma conta antiga pede uma **palavra-passe nova** (ecrã "Migração de conta antiga"). Os pianos, avaliações e locais visitados antigos foram copiados.

## Google (grátis) e Apple (conta Apple Developer paga, 99 USD/ano)
Os botões só aparecem depois de ativares cada um em *Supabase → Authentication → Sign In / Providers*.
**Google:** console.cloud.google.com → projeto → Ecrã de consentimento OAuth (Externo, domínio autorizado `supabase.co`, publicar) → Credenciais → ID de cliente OAuth (Aplicação Web, origem `https://topsbusinesspt-lab.github.io`, redirecionamento `https://oonhxwluuiujuugcqgym.supabase.co/auth/v1/callback`) → cola o ID e o segredo no Supabase.
**Apple:** developer.apple.com → Identifiers: App ID com *Sign in with Apple* e um Services ID (domínio `oonhxwluuiujuugcqgym.supabase.co`, retorno `https://oonhxwluuiujuugcqgym.supabase.co/auth/v1/callback`) → Keys: chave com *Sign in with Apple* (guarda o `.p8` e o Key ID; o Team ID está no canto superior direito) → `node apple-secret.mjs TEAM_ID KEY_ID SERVICES_ID AuthKey_XXXX.p8` gera o segredo (6 meses) → cola no Supabase.

## Música
31 peças de Chopin, Rachmaninoff, Scriabin, Liszt, Mozart, Bach, Beethoven, Schubert e Debussy do Wikimedia Commons (domínio público ou licenças livres), em streaming. Créditos no botão "Créditos da música" do rádio (canto inferior esquerdo).

Os menus do Google, da Apple e do Supabase mudam de vez em quando; se um nome for diferente, procura o equivalente.
