# 🛒 Aplicación Web de Comercio Electrónico

## 📄 Descripción

La **Aplicación Web de Comercio Electrónico** es una plataforma de compras en línea desarrollada utilizando **React, React Router y Vite**. Esta aplicación permite a los usuarios explorar un catálogo de productos, agregarlos a un carrito de compras, guardar productos como favoritos y gestionar sus compras de forma sencilla.

El objetivo del proyecto es ofrecer una experiencia de usuario fluida mediante una interfaz moderna y una navegación rápida sin recargar la página. Además, la aplicación utiliza **Local Storage** para almacenar la información del carrito y de los productos favoritos, permitiendo que los datos permanezcan guardados incluso después de cerrar o recargar el navegador.

Este proyecto fue desarrollado como una práctica de desarrollo frontend moderno utilizando componentes reutilizables y una arquitectura organizada.

---

## 🚀 Características principales

* **Catálogo de productos**
  Permite visualizar diferentes productos disponibles con información como nombre, precio e imagen.

* **Carrito de compras**
  Los usuarios pueden agregar productos al carrito, eliminar productos o modificar su selección antes de realizar una compra.

* **Sistema de favoritos**
  Permite guardar productos favoritos para acceder a ellos rápidamente en otra sección.

* **Navegación dinámica**
  Implementada con **React Router**, permitiendo cambiar entre páginas sin recargar la aplicación.

* **Persistencia de datos**
  El carrito de compras y los productos favoritos se almacenan utilizando **Local Storage**.

* **Diseño responsivo**
  La interfaz se adapta a diferentes tamaños de pantalla como computadoras, tablets y dispositivos móviles.

---

## 🖥️ Interfaz gráfica

La aplicación cuenta con una interfaz simple e intuitiva que facilita la navegación y el uso por parte del usuario.

### Secciones principales de la interfaz

* **Header**
  Contiene el logo de la aplicación, el menú de navegación y accesos rápidos al carrito y a los favoritos.

* **Catálogo de productos**
  Muestra todos los productos disponibles para que el usuario pueda explorarlos.

* **Carrito de compras**
  Permite visualizar los productos agregados y gestionar las compras.

* **Favoritos**
  Muestra los productos que el usuario ha guardado como favoritos.

* **Footer**
  Contiene información adicional y enlaces del sitio.

## 🏗️ Arquitectura del proyecto

El proyecto sigue una estructura modular basada en **componentes reutilizables y organización por funcionalidades (features)**, lo que facilita su mantenimiento y escalabilidad.

```
.
├── index.html
├── package.json
├── vite.config.js
├── src
│   ├── main.jsx
│   ├── App.jsx
│   ├── Routes.jsx
│   ├── features
│   │   ├── view
│   │   │   ├── utils
│   │   │   │   ├── catalogo.js
│   │   │   │   ├── favorites.js
│   │   │   │   ├── card.js
│   │   │   ├── components
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Content.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Account.jsx
│   │   │   │   ├── Favorites.jsx
│   │   │   │   ├── Purchases.jsx
│   │   │   │   ├── Article.jsx
│   │   │   │   ├── Offers.jsx
│   │   │   │   ├── Cart.jsx
```

### Tecnologías utilizadas

* **React**
* **React Router DOM**
* **Vite**
* **Material UI**
* **JavaScript (ES6+)**
* **Local Storage**

### Herramientas de desarrollo

* npm o yarn
* ESLint
* Babel
* Vite

---

## 📦 Instalación

Para ejecutar el proyecto en tu entorno local, sigue estos pasos:

1. Clonar el repositorio

```
git clone https://github.com/tuusuario/tu-repositorio.git
```

2. Entrar en la carpeta del proyecto

```
cd tu-repositorio
```

3. Instalar las dependencias

```
npm install
```

4. Ejecutar el servidor de desarrollo

```
npm run dev
```

5. Abrir el navegador en:

```
http://localhost:3000
```

---

## 💻 Uso

1. Explorar el catálogo de productos disponible.
2. Agregar productos al carrito de compras.
3. Guardar productos favoritos.
4. Revisar el carrito antes de finalizar la compra.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si deseas mejorar el proyecto:

1. Haz un **fork** del repositorio.
2. Crea una nueva rama para tu funcionalidad.
3. Realiza tus cambios.
4. Envía un **Pull Request**.

---

## 📝 Licencia

Este proyecto está bajo la **Licencia MIT**.

---

## 👤 Datos importantes del autor

**Nombre:** Emmanuel Ortiz Cano
**Área:** Desarrollo de Software

**Tecnologías utilizadas en el proyecto**

* React
* JavaScript
* Vite
* Material UI

**Contacto**

GitHub: https://github.com/Emmanueldor8
Email: emmanuel2171763@gmail.com

---


