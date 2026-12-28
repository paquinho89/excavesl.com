# Excave

Web corporativa en galego con React, Vite e Django. O frontend está no cartafol `CLIENT` e Django en `BACKEND`. As fotografías son ilustrativas e os textos son unha primeira proposta para revisar cos datos reais da empresa.

## Requisitos

- Node.js 18 ou superior.
- Python 3.10 ou superior para Django 5.2.

## Desenvolvemento

Nun terminal:

```powershell
py -3.10 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python BACKEND\manage.py migrate
python BACKEND\manage.py createsuperuser
python BACKEND\manage.py runserver
```

Se tes outra versión compatible de Python, substitúe `py -3.10` pola versión instalada. Noutro terminal:

```powershell
cd CLIENT
npm install
npm run dev
```

Abre `http://127.0.0.1:5173/`. Vite redirixe `/api/` a Django en `127.0.0.1:8000`. As orixes locais do porto 5173 están permitidas para CSRF no modo de desenvolvemento; se usas outro porto, configúrao mediante `DJANGO_CSRF_TRUSTED_ORIGINS`, cunha lista de orixes separadas por comas. As mensaxes gárdanse na base de datos local e pódense consultar no panel de administración de Django en `http://127.0.0.1:8000/admin/`. Ademais, envíase unha notificación a `excaveoficina@gmail.com` mediante o servidor SMTP configurado.

O formulario solicita nome, correo electrónico, teléfono e mensaxe. As mensaxes anteriores á incorporación do teléfono conservaranse co campo baleiro.

## Correo do formulario

Antes de iniciar Django, configura as credenciais SMTP no contorno do servidor. Por defecto úsase Gmail (`smtp.gmail.com`, porto 587 e TLS). Para unha conta de Gmail que teña activada a verificación en dous pasos, usa un contrasinal de aplicación:

```powershell
$env:DJANGO_EMAIL_HOST_USER = "conta-remitente@gmail.com"
$env:DJANGO_EMAIL_HOST_PASSWORD = "<contrasinal de aplicación>"
python BACKEND\manage.py runserver
```

Non gardes o contrasinal no código nin o compartas. Se usas outro provedor, configura tamén `DJANGO_EMAIL_HOST`, `DJANGO_EMAIL_PORT` e `DJANGO_EMAIL_USE_TLS` (`1` ou `0`); opcionalmente, `DJANGO_DEFAULT_FROM_EMAIL` define un remitente autorizado polo provedor. A resposta ao correo diríxese ao enderezo indicado polo cliente.

Se falla o envío SMTP, a mensaxe segue gardada no panel de administración, rexístrase o erro no servidor e a páxina avisa o cliente. Non hai reintentos automáticos: revisa o rexistro e o panel de administración para recuperar as consultas afectadas. É necesario configurar as credenciais tamén no servidor de produción.

Para comprobar o proxecto: `python BACKEND\manage.py test` desde a raíz e `npm run build` desde `CLIENT`. A compilación xérase en `CLIENT/dist`.

## Despregamento en Railway

Conecta o repositorio ao servizo de Railway e deixa o directorio raíz do servizo na raíz do proxecto. Railway usará o `Dockerfile` para compilar React, recoller os estáticos de Django e iniciar Gunicorn. Se hai un comando de inicio personalizado, elimínao para usar o do Dockerfile. As migracións execútanse ao iniciar o servizo.

Antes do primeiro despregamento, engade un **volume** ao servizo e establece o punto de montaxe en `/data`. A base de datos SQLite gardarase dentro do volume; sen volume, a aplicación rexeitará o inicio en Railway para evitar perder mensaxes. O volume non se monta durante a compilación, polo que as migracións execútanse no inicio. Configura copias de seguridade do volume. Un volume limita o servizo a unha única réplica; para escalar, usa unha base de datos externa.

Na sección **Variables** do servizo configura:

- `DJANGO_DEBUG=0`
- `DJANGO_SECRET_KEY`: unha clave aleatoria longa e exclusiva, gardada como segredo. Por exemplo, xéraa localmente con `python -c "import secrets; print(secrets.token_urlsafe(64))"`.
- `DJANGO_ALLOWED_HOSTS`: nomes de dominio separados por comas, sen `https://`, por exemplo `excavesl.com,www.excavesl.com,exemplo.up.railway.app`.
- `DJANGO_CSRF_TRUSTED_ORIGINS`: orixes HTTPS separadas por comas, por exemplo `https://excavesl.com,https://www.excavesl.com,https://exemplo.up.railway.app`.
- `DJANGO_EMAIL_HOST_USER` e `DJANGO_EMAIL_HOST_PASSWORD`: credenciais SMTP configuradas como segredos, tal como se explica arriba.

Substitúe os dominios de exemplo polos reais. Railway proporciona `PORT` e `RAILWAY_VOLUME_MOUNT_PATH` automaticamente. Xera ou configura o dominio público en Railway e volve despregar despois de gardar as variables e o volume. Comproba a páxina, os seus recursos, o panel `/admin/` e o envío do formulario. Para crear unha conta de administración executa `python BACKEND/manage.py createsuperuser` no contorno do servizo co volume montado.

Unha base de datos SQLite existente non se copia automaticamente ao volume. Se precisas conservar mensaxes anteriores, fai unha copia segura e restaura a base de datos no volume antes de usala; non a subas ao repositorio.

## Antes de publicar

Esta é unha base de desenvolvemento, non unha configuración de produción completa. Revisa os textos e dereitos das fotografías, engade os datos reais e os textos legais e de privacidade adecuados, e establece unha política de conservación e acceso ás mensaxes. Configura HTTPS, copias de seguridade, protección contra abuso do formulario e os axustes de seguridade de Django. Consulta a lista de comprobación de despregamento de Django antes de publicar.
