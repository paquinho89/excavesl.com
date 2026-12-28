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

## Antes de publicar

Esta é unha base de desenvolvemento, non unha configuración de produción completa. Revisa os textos e dereitos das fotografías, engade os datos reais e os textos legais e de privacidade adecuados, e establece unha política de conservación e acceso ás mensaxes. Configura HTTPS, copias de seguridade, protección contra abuso do formulario e os axustes de seguridade de Django. Establece `DJANGO_DEBUG=0`, unha `DJANGO_SECRET_KEY` segura e `DJANGO_ALLOWED_HOSTS` cos dominios permitidos. Configura un servidor para servir a compilación de Vite e redirixir `/api/` e `/admin/` a Django baixo a mesma orixe, ademais dos ficheiros estáticos de administración (`python BACKEND\manage.py collectstatic` desde a raíz). Consulta a lista de comprobación de despregamento de Django antes de publicar.
