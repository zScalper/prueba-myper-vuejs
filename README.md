# 🚀 Prueba Técnica - Gestión de Usuarios (CRUD)

Aplicación web desarrollada como prueba técnica para la posición de Front End Developer. Implementa un sistema CRUD completo consumiendo una API externa y gestionando el estado localmente.

## 🛠️ Tecnologías Utilizadas

* **Framework:** Vue 3 (Composition API + `<script setup>`)
* **Lenguaje:** TypeScript
* **Estado:** Pinia (Store Management)
* **Estilos:** Tailwind CSS
* **Iconos:** Heroicons
* **Build Tool:** Vite
* **HTTP Client:** Axios

## ✨ Funcionalidades

* ✅ **Listado de Usuarios:** Consumo de API externa (JSONPlaceholder) con indicador de carga.
* ✅ **Creación de Usuarios:** Formulario con validaciones (Email) y generación automática de ID local.
* ✅ **Edición:** Reutilización de modal para actualizar datos en el estado local.
* ✅ **Eliminación:** Modal de confirmación personalizado antes de borrar registros.
* ✅ **Diseño Responsive:** Tabla adaptable a móviles y layouts optimizados.
* ✅ **Clean Code:** Arquitectura modular separando API, Store y Componentes UI (Atom Design).

## 📦 Instalación y Ejecución

1.  Clonar el repositorio:
    ```bash
    git clone https://github.com/zScalper/prueba-myper-vuejs.git
    ```

2.  Instalar dependencias:
    ```bash
    npm install
    ```

3.  Ejecutar servidor de desarrollo:
    ```bash
    npm run dev
    ```

## 📂 Estructura del Proyecto

```text
src/
├── api/          # Capa de conexión con APIs externas
├── components/   # Componentes UI reutilizables (Atom Design)
├── interfaces/   # Definiciones de tipos TypeScript
├── stores/       # Gestión de estado global (Pinia)
└── views/        # Vistas principales de la aplicación
```
