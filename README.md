# E1-M7 — Configuración de la Conexión a la Base de Datos 🐘

## Objetivo

Aprender el proceso fundamental para conectar una aplicación Node.js a una base de datos PostgreSQL. Se utiliza el paquete `pg`, la librería estándar para esta tarea, y se configura un **pool de conexiones**, que es la práctica recomendada para gestionar las conexiones de manera eficiente y robusta.

---

## Prerrequisitos

Necesitas tener acceso a una base de datos PostgreSQL (local con Docker o remota) y tener a mano los siguientes datos de conexión:

| Parámetro   | Descripción                        | Valor por defecto |
|-------------|------------------------------------|-------------------|
| `user`      | Usuario de la base de datos        | —                 |
| `host`      | Dirección del servidor             | `localhost`       |
| `database`  | Nombre de la base de datos         | —                 |
| `password`  | Contraseña del usuario             | —                 |
| `port`      | Puerto de conexión                 | `5432`            |

---

## Instrucciones

### Paso 1 — Instalación del paquete

Abre la terminal en la carpeta de tu proyecto e instala el paquete `pg`:

```bash
npm install pg
```

---

### Paso 2 — Creación del script de conexión

Crea un nuevo archivo llamado `db-connect.js` (o `db.js`) e importa la clase `Pool` desde la librería `pg`:

```js
const { Pool } = require('pg');
```

---

### Paso 3 — Configuración del Pool de Conexiones

Un **pool** gestiona un conjunto de conexiones abiertas a la base de datos, permitiendo que tu aplicación las reutilice en lugar de abrir y cerrar una nueva conexión para cada consulta.

1. Crea un objeto de configuración con tus credenciales.
2. Crea una nueva instancia de `Pool` pasándole dicho objeto.

```js
// ⚠️ No subas credenciales reales al repositorio.
// Usa variables de entorno en producción (process.env.DB_USER, etc.)
const pool = new Pool({
  user: 'tu_usuario',
  host: 'localhost',
  database: 'tu_base_de_datos',
  password: 'tu_contraseña',
  port: 5432,
});
```

---

### Paso 4 — Verificación de la conexión con Async/Await

Para confirmar que la configuración es correcta, se intenta obtener un cliente del pool dentro de un bloque `try...catch`:

```js
async function verificarConexion() {
  let client;

  try {
    client = await pool.connect();
    console.log('✅ Conexión exitosa a PostgreSQL');
  } catch (err) {
    console.error('❌ Error al conectar a PostgreSQL:', err);
  } finally {
    if (client) client.release(); // Libera el cliente de vuelta al pool
    await pool.end();             // Cierra el pool al terminar el script
  }
}

verificarConexion();
```

> **Importante:** `pool.connect()` reserva un cliente del pool. Siempre debes liberarlo con `client.release()` cuando termines de usarlo para evitar que el pool se agote.

---

### Paso 5 — Ejecución del script

Guarda el archivo y ejecútalo desde la terminal:

```bash
node db-connect.js
```

Deberías ver en consola uno de estos resultados:

```
✅ Conexión exitosa a PostgreSQL
```
```
❌ Error al conectar a PostgreSQL: <detalle del error>
```

---

## Conceptos aplicados

| Concepto | Descripción |
|---|---|
| **Node-Postgres (`pg`)** | Librería estándar para interactuar con PostgreSQL desde Node.js |
| **Pool de Conexiones** | Gestiona múltiples conexiones reutilizables, evitando la sobrecarga de crear/destruir conexiones constantemente |
| **Programación Asíncrona** | Uso de `async/await` para manejar operaciones de red que toman tiempo |
| **Manejo de Errores** | Uso de `try...catch` para capturar fallos de conexión de forma controlada |

---

## Entrega 📤

El trabajo debe entregarse a través de un **repositorio público en GitHub**.

> 🔐 **MUY IMPORTANTE:** No subas tus credenciales (usuario, contraseña) directamente en el código. Utiliza variables de entorno (`process.env`) o al menos indica con comentarios que deben ser reemplazadas.

Comparte únicamente el enlace al repositorio.