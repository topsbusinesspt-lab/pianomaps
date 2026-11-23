# Pianomaps

Pianos, escolas de piano e lojas de pianos de todo o mundo, com contas, música clássica e confirmação pela comunidade.

## Tipos de local (cada um com o seu símbolo no mapa)
Ao adicionar, escolhe **Piano**, **Escola de piano** ou **Loja de pianos**. O pino mostra o símbolo do tipo (teclas, capelo, saco de loja) e a cor diz o estado: **vermelho** = por confirmar, **verde** = confirmado (10 contas responderam "Sim" ou o dono verificou).
Na legenda do mapa, toca num tipo para esconder ou mostrar esses pinos.

## O dono / administrador
É a conta com o email **franciscodellazaro.eec@gmail.com**. Fica automaticamente com o nome **Francisco Lázaro** (que mais ninguém pode usar) e com o **Painel de admin** no menu da conta. É o servidor que decide isto, a partir do email; não há forma de alguém se tornar admin pelo site.
Pode: **verificar** qualquer piano (fica verde logo, sem esperar pelos 10 votos) ou remover a verificação, **verificar todos** de uma vez, **editar** (nome, descrição, tipo, posição, foto) e **eliminar** qualquer piano, **eliminar comentários** de qualquer pessoa, **ver todas as contas** (nome, email, data de criação, última entrada, nº de pianos e avaliações), **editar contas** (nome, descrição, remover foto) e **eliminar contas** (os pianos dela ficam no mapa, sem dono).

> **Importante:** cria a conta do dono LOGO depois de correres o SQL e antes de divulgares o site. Com a confirmação por email desligada, quem se registasse primeiro com esse email ficaria como dono. Depois de a conta existir, ninguém mais a pode criar.

## Instalar (por ordem)
1. **Supabase → SQL Editor → New query:** cola o `supabase-migracao.sql` e carrega em **Run**. Não apaga contas e pode ser corrido mais vezes. Mantém as contas antigas (que pedem uma palavra-passe nova na primeira entrada) e copia os pianos, avaliações e locais visitados antigos.
2. **Supabase → Authentication:** em *Sign In / Providers → Email* desliga **Confirm email**; em *URL Configuration* mete `https://topsbusinesspt-lab.github.io/pianomaps/` em *Site URL* e *Redirect URLs*.
3. **GitHub:** descompacta o zip, entra na pasta e carrega tudo (incluindo `assets` e `icons`) em *Add file → Upload files → Commit changes*. Abre o site numa janela anónima.
4. **Cria já a conta do dono** no site, com o email do dono (ou entra, se já a tinhas). Se for uma conta antiga, vai pedir a palavra-passe nova.
5. (Opcional) Google e Apple: ver abaixo.

## Google (grátis)
1. https://console.cloud.google.com → cria um projeto → **Ecrã de consentimento OAuth** (Externo, nome *Pianomaps*, domínio autorizado `supabase.co`) e **publica a app**.
2. **Credenciais → ID de cliente OAuth → Aplicação Web**: origem `https://topsbusinesspt-lab.github.io`, redirecionamento `https://oonhxwluuiujuugcqgym.supabase.co/auth/v1/callback`.
3. Supabase → **Authentication → Sign In / Providers → Google**: liga e cola o ID e o segredo.

## Apple (precisa de conta Apple Developer paga, 99 USD/ano)
1. developer.apple.com → **Identifiers**: cria um **App ID** com *Sign in with Apple* e um **Services ID** (ex.: `com.pianomaps.web`) com domínio `oonhxwluuiujuugcqgym.supabase.co` e retorno `https://oonhxwluuiujuugcqgym.supabase.co/auth/v1/callback`.
2. **Keys**: cria uma chave com *Sign in with Apple*, descarrega o `.p8` (só uma vez) e anota o Key ID. O Team ID está no canto superior direito.
3. `node apple-secret.mjs TEAM_ID KEY_ID SERVICES_ID AuthKey_XXXX.p8` gera o segredo (dura 6 meses).
4. Supabase → **Authentication → Sign In / Providers → Apple**: liga, Client IDs = o Services ID, Secret Key = o segredo gerado.
Os botões do Google e da Apple só aparecem no site depois de os ativares no Supabase.

## Notas
- A música vem do Wikimedia Commons (domínio público ou licenças livres); os créditos estão no botão "Créditos da música" do rádio.
- Os menus do Google, da Apple e do Supabase mudam de vez em quando; se um nome for diferente, procura o equivalente.
