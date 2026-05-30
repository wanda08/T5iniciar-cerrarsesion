# Práctica OIDC con Auth0 y Angular

## Descripción

Esta práctica consiste en implementar un sistema de autenticación basado en OpenID Connect (OIDC) utilizando Auth0 como proveedor de identidad e integrarlo con una aplicación Angular. La aplicación permite a los usuarios iniciar sesión, cerrar sesión y visualizar información básica de su perfil obtenida desde el ID Token.

## Objetivo

Implementar un mecanismo de autenticación seguro utilizando el protocolo OpenID Connect (OIDC), permitiendo la gestión de sesiones y la obtención de datos de identidad del usuario autenticado.

## Tecnologías Utilizadas

* Angular
* TypeScript
* Auth0
* OpenID Connect (OIDC)
* HTML
* CSS

## Dependencias Instaladas

```bash
npm install @auth0/auth0-angular
```

## Configuración de Auth0

Se creó una aplicación de tipo **Single Page Application (SPA)** en Auth0 con la siguiente configuración:

### Allowed Callback URLs

```text
http://localhost:4200
```

### Allowed Logout URLs

```text
http://localhost:4200
```

### Allowed Web Origins

```text
http://localhost:4200
```

## Funcionalidades Implementadas

* Inicio de sesión mediante Auth0.
* Cierre de sesión seguro.
* Obtención de información del usuario autenticado.
* Visualización de nombre del usuario.
* Visualización de correo electrónico.
* Visualización de fotografía de perfil.
* Gestión de sesión utilizando OIDC.

## Estructura del Proyecto

```text
src/
│
├── app/
│   ├── app.ts
│   ├── app.html
│   ├── app.css
│   ├── app.config.ts
│   └── app.routes.ts
│
├── main.ts
└── styles.css
```

## Ejecución del Proyecto

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Entrar al proyecto:

```bash
cd practica-oidc-auth0
```

3. Instalar dependencias:

```bash
npm install
```

4. Ejecutar la aplicación:

```bash
ng serve
```

5. Abrir en el navegador:

```text
http://localhost:4200
```

## Resultados Esperados

Al ejecutar la aplicación el usuario podrá:

* Iniciar sesión utilizando Auth0.
* Visualizar su nombre.
* Visualizar su correo electrónico.
* Visualizar su fotografía de perfil.
* Cerrar sesión correctamente.

## Conclusión

Durante esta práctica se implementó exitosamente un sistema de autenticación basado en OpenID Connect utilizando Auth0 y Angular. Se comprendió el funcionamiento de los proveedores de identidad, la gestión de sesiones y el uso de tokens para obtener información del usuario autenticado. Además, se observó cómo OIDC simplifica la autenticación en aplicaciones modernas, proporcionando una solución segura y estandarizada para la identificación de usuarios.
