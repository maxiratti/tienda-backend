# 🛒 Backend - Gestión de Productos

Aplicación de línea de comandos desarrollada con Node.js que permite interactuar con la API FakeStore para gestionar productos de una tienda.

---

## 🚀 Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/maxiratti/tienda-backend.git
```

2. Entrar al proyecto:

```bash
cd tienda-backend
```

3. Instalar dependencias (si aplica):

```bash
npm install
```

---

## ▶️ Uso

Ejecutar comandos desde la terminal con:

```bash
npm run start <METHOD> <RESOURCE> [PARAMS]
```

---

## 📌 Comandos disponibles

### 📥 Obtener todos los productos
```bash
npm run start GET products
```

---

### 🔍 Obtener un producto por ID
```bash
npm run start GET products/1
```

---

### ➕ Crear un producto
```bash
npm run start POST products nombre precio categoria
```

📌 Ejemplo:
```bash
npm run start POST products Camiseta 200 ropa
```

---

### ❌ Eliminar un producto
```bash
npm run start DELETE products/1
```

---

## 🧠 Tecnologías utilizadas

- Node.js
- JavaScript (ESModules)
- Fetch API
- FakeStore API

---

## 🌐 API utilizada

https://fakestoreapi.com

---

## ⚠️ Notas importantes

- La API FakeStore **simula** las operaciones (POST y DELETE no persisten cambios reales).
- Se utilizan argumentos de línea de comandos (`process.argv`) para interpretar las acciones.
- El proyecto está configurado con `"type": "module"` para usar `import/export`.

---

## 📦 Ejemplo real de ejecución

```bash
npm run start GET products/5
```

---

## 👨‍💻 Autor

Proyecto realizado como preentrega para curso de Backend con Node.js por Maximiliano Ratti