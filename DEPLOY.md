# Publicar o site no alojamento

O site é **estático**: depois de gerado, é só uma pasta (`dist/`) com ficheiros HTML, CSS, JS e imagens.
Funciona em qualquer alojamento (cPanel, Plesk, etc.) **sem precisar de WordPress nem base de dados**.

## 1. Gerar o site
No computador, dentro da pasta do projeto:

```bash
npm install
```

```bash
npm run build
```

Fica tudo em `dist/`. Para ver antes de publicar:

```bash
npm run preview
```

## 2. O que fazer com o WordPress atual
O alojamento tem WordPress instalado mas sem site. O site novo substitui-o:
1. No painel do alojamento (cPanel → **Gestor de Ficheiros**), abrir a pasta `public_html`.
2. **Fazer cópia de segurança** (selecionar tudo → Comprimir → descarregar o .zip).
3. Mover os ficheiros do WordPress para uma subpasta (ex.: `public_html/_wordpress_antigo`) ou apagá-los
   se tiver a certeza de que não são precisos. *Atenção*: se no futuro quiserem usar WooCommerce para a loja,
   pode reinstalar-se o WordPress num subdomínio (ex.: `loja.eletrel.pt`).

## 3. Enviar os ficheiros
**Opção A — Gestor de Ficheiros (mais simples)**
1. Comprimir o **conteúdo** de `dist/` num .zip (não a pasta em si).
2. No Gestor de Ficheiros, entrar em `public_html` → **Carregar** o .zip → **Extrair**.
3. Confirmar que `public_html/index.html` e `public_html/.htaccess` existem
   (ativar "Mostrar ficheiros ocultos" para ver o `.htaccess`).

**Opção B — FTP (FileZilla)**
1. Usar os dados de FTP do painel do alojamento.
2. Copiar o conteúdo de `dist/` para `public_html/`.

## 4. Verificar
- Abrir https://eletrel.pt e percorrer o menu.
- Confirmar que o certificado SSL (HTTPS) está ativo (cPanel → SSL/TLS Status → AutoSSL).
- O `.htaccess` incluído redireciona para `https://eletrel.pt` (sem www) e mostra a página 404 personalizada.

## 5. Ativar o formulário (quando quiserem)
Hoje o formulário **não envia mensagens** e diz isso claramente ao visitante. Duas formas de ativar:

**A) PHP no próprio alojamento**
1. Copiar `server/contact.php.example` para `public/api/contact.php`.
2. Em `src/config/site.ts`: `formEndpoint: '/api/contact.php'`.
3. `npm run build` e enviar novamente.
4. Fazer um envio de teste e confirmar a receção em geral@eletrel.pt
   (se o alojamento bloquear `mail()`, usar PHPMailer com o SMTP da conta de email).

**B) Serviço externo (Formspree, Web3Forms…)**
1. Criar conta, criar um formulário com destino geral@eletrel.pt e copiar o endereço (ex.: `https://formspree.io/f/abcd1234`).
2. Pôr esse endereço em `formEndpoint`, gerar e enviar.
3. Atualizar a Política de Privacidade com o nome do serviço.

## 6. Depois de publicar
- Google Search Console: adicionar a propriedade `eletrel.pt` e submeter `https://eletrel.pt/sitemap-index.xml`.
- Perfil Google Empresa: adicionar o link do site.
- Redes sociais: adicionar o link do site na bio do Instagram, Facebook e LinkedIn.
