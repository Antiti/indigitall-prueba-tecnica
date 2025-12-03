# Prueba Técnica - Desarrollador Node.js Backend

## 👋 Bienvenido

Esta prueba técnica forma parte del proceso de selección para unirte al equipo de desarrollo de **Indigitall**, una empresa líder en soluciones de comunicación omnicanal y marketing automation.

Buscamos desarrolladores Node.js con sólidos conocimientos en backend, bases de datos y capacidad de aprender e investigar de forma autónoma. Esta prueba está diseñada para evaluar tus habilidades técnicas en un entorno realista similar al que trabajarás en el día a día.

## ⏱️ Tiempo Estimado: 2 horas

Esta prueba evalúa tus conocimientos en Node.js, Sequelize, APIs REST y capacidad de investigación.

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu máquina:

### Docker & Docker Compose
- **Docker**: versión 20.10 o superior
- **Docker Compose**: versión 1.29 o superior (o Docker Compose V2 integrado en Docker Desktop)

**Verificar instalación:**
```bash
docker --version
# Debe mostrar: Docker version 20.10.x o superior

docker-compose --version
# Debe mostrar: Docker Compose version 1.29.x o superior
# O: Docker Compose version v2.x.x
```

**Instalación:**
- **Linux**: [Instalar Docker Engine](https://docs.docker.com/engine/install/) y [Docker Compose](https://docs.docker.com/compose/install/)
- **macOS/Windows**: [Docker Desktop](https://www.docker.com/products/docker-desktop/) (incluye Docker Compose)

### Recursos del Sistema
- **RAM**: Mínimo 2GB libres (Docker necesita recursos para PostgreSQL y Node.js)
- **Disco**: ~500MB para imágenes de Docker

### Herramientas Opcionales
- **curl**: Para probar los endpoints (viene preinstalado en Linux/macOS)
- **Editor de código**: VS Code, Sublime, o tu preferido

**IMPORTANTE:** No necesitas tener Node.js ni PostgreSQL instalados localmente. Todo se ejecuta dentro de contenedores Docker.

---

## 🚀 Inicio Rápido

**IMPORTANTE:** Usa los scripts npm para garantizar que todo funciona correctamente.

```bash
# 1. Levantar el proyecto (esto puede tardar 1-2 minutos la primera vez)
npm run docker:up

# El script automáticamente:
# - Levanta los contenedores de Docker
# - Espera a que PostgreSQL esté listo
# - Verifica que la aplicación responde correctamente
# - Te mostrará un mensaje de confirmación cuando todo esté listo
```

Cuando veas este mensaje, todo está listo:

```
╔═══════════════════════════════════════════════════════════╗
║           ✅ PROYECTO INICIADO CORRECTAMENTE              ║
╚═══════════════════════════════════════════════════════════╝

🌐 API disponible en:      http://localhost:30010
📚 Documentación (Swagger): http://localhost:30010/api-docs
🏥 Health check:           http://localhost:30010/health
```

**¡Ya está todo funcionando!** 

El proyecto incluye:
- PostgreSQL con datos de ejemplo
- Express app configurada
- Sequelize conectado

**Nota importante:** La primera vez puede tardar 1-2 minutos mientras se descargan las imágenes de Docker y se construye el proyecto. Las siguientes veces será más rápido.

**Para detener y limpiar todo:**
```bash
npm run docker:down
```

**Nota:** Se permite instalar librerías adicionales si lo consideras necesario (como `bluebird` para manejo avanzado de promesas). Sin embargo, el uso excesivo de librerías innecesarias podría ser considerado negativamente.

---

## 📋 Tareas a Realizar

### **TAREA 1: Completar Servicio de Candidatos**

**Objetivo:** Implementar la capa de servicio que interactúa con la base de datos utilizando Sequelize ORM. Esta capa se encargará de todas las operaciones CRUD sobre la tabla de candidatos.

**Archivo:** `services/candidateService.js`

El archivo ya existe con 4 funciones vacías. Implementa cada una usando el modelo `Candidate`.

**Funciones a completar:**
1. `createCandidate(data)` - Crear un candidato
2. `getCandidateByEmail(email)` - Buscar candidato por email
3. `updateCandidateScore(email, score)` - Actualizar puntuación (también updated_at)
4. `getAllCandidates()` - Obtener todos ordenados por created_at DESC

**Respuestas esperadas:**
- Devolver el objeto creado/encontrado/actualizado directamente
- Devolver array de objetos en `getAllCandidates()`
- Lanzar error si hay problemas (el controller lo manejará)

**Referencia:** Consulta la documentación de Sequelize para ver los métodos disponibles.

---

### **TAREA 2: Crear Endpoints REST**

**Objetivo:** Desarrollar una API REST completa con dos endpoints (GET y POST) para gestionar candidatos. Deberás implementar los controladores, documentar la API con OpenAPI y registrar las rutas en Express.

**Archivos a completar:**
- `app/controllers/candidateController.js`
- `app/openapi/api.yaml`
- `app/app.js`

#### Paso 1: Completar el Controller

El archivo ya existe con métodos vacíos. Debes:
- Implementar `getAllCandidates()` y `createCandidate()`
- Usar `candidateService` para trabajar con los datos
- Usar `ResponseHelper` para las respuestas HTTP

**Respuestas esperadas:**
- GET `/candidates`: Devolver el array de candidatos con el status correcto
- POST `/candidates`: Devolver el status correcto con el candidato creado
- Validar datos: Si faltan campos obligatorios, devolver el status correspondiente con un mensaje descriptivo
- Errores: Cualquier otro tipo de error, se debe devolver con el status correspondiente y su mensaje descriptivo

#### Paso 2: Completar OpenAPI

El archivo `app/openapi/api.yaml` tiene el schema `Candidate` completo y los paths `/candidates` con `get:` y `post:` comentados.

Descomenta y completa cada endpoint con: `summary`, `tags`, `operationId`, `x-eov-operation-handler`, `responses`. En POST también agrega `requestBody`.

#### Paso 3: Agregar Rutas en app.js

Abre `app/app.js` y busca la línea `// TODO: Aquí el candidato debe agregar sus rutas`.

**Ejemplo genérico de cómo agregar rutas:**

```javascript
import UserController from './controllers/userController.js';

// Rutas de ejemplo (NO uses esto tal cual)
app.get('/users', UserController.getAllUsers);
app.post('/users', UserController.createUser);
app.get('/products/:id', ProductController.getById);
app.delete('/products/:id', ProductController.delete);
```

**Adapta esto** para tus endpoints de candidates.

**Probar endpoints:**
```bash
# GET
curl http://localhost:30010/candidates

# POST
curl -X POST http://localhost:30010/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan Pérez","email":"juan@test.com","score":85}'
```

---

### **TAREA 3: Script de Sincronización**

**Objetivo:** Crear un script automatizado que consuma una API pública externa, procese los datos obtenidos y los sincronice con la base de datos. El script debe manejar tanto inserciones como actualizaciones.

**Archivo:** `scripts/syncCandidates.js`

Completa el método `run()` del script.

**Datos a obtener de la API:**
- URL: `https://randomuser.me/api/?results=5`
- Extraer de cada usuario: nombre completo (`name.first + ' ' + name.last`), `email`
- Generar `score` aleatorio (0-100)

**Procesamiento en base de datos:**
- Usa `candidateService` para crear o actualizar candidatos
- Si el email existe, actualiza el score
- Registra en logs el resultado final (insertados/actualizados)

**Respuesta esperada:**
- Debe hacer logs informativos con `logger.info()` mostrando resultados
- Si hay errores, usar `logger.error()` y lanzar el error

**Ejecutar:**
```bash
docker-compose exec app npm run dispatch syncCandidates '{}'
```

---

### **TAREA 4: Investigación Hubspot API**

**Objetivo:** Demostrar capacidad de investigación y comprensión de documentación técnica de terceros. Debes implementar una integración con Hubspot CRM para crear o actualizar contactos, investigando por tu cuenta la API oficial.

**Archivo:** `services/hubspotService.js`

Completa la función `upsertContact()` investigando la documentación de Hubspot.

**IMPORTANTE:** No hay API key configurada, por lo que no podrás probar la llamada real. Se evaluará la investigación y el código implementado.

**Recursos:**
- https://developers.hubspot.com/docs/api/crm/contacts

**Debes averiguar:**
- ¿Qué endpoint usar?
- ¿Qué método HTTP?
- ¿Qué headers necesitas?
- ¿Cómo estructurar el body?
- ¿Cómo especificar que email es el ID único?

**Respuesta esperada:**
- La función debe devolver el objeto de respuesta de la API de Hubspot
- No es necesario validar la API key (no está configurada)

---

## ✅ Checklist de Entrega

- [ ] `services/candidateService.js` con 4 funciones implementadas
- [ ] `app/controllers/candidateController.js` completado
- [ ] `app/openapi/api.yaml` con endpoints `/candidates` documentados
- [ ] `app/app.js` con rutas agregadas
- [ ] Endpoints funcionan: `curl http://localhost:30010/candidates`
- [ ] `scripts/syncCandidates.js` completo y ejecutable
- [ ] `services/hubspotService.js` implementado

---

## 🆘 Comandos Útiles

```bash
# Iniciar el proyecto
npm run docker:up

# Detener y limpiar completamente
npm run docker:down

# Ver logs de la aplicación
docker-compose logs -f app

# Ver logs de PostgreSQL
docker-compose logs -f postgres

# Reiniciar solo la app (útil si haces cambios)
docker-compose restart app

# Conectar a PostgreSQL
docker-compose exec postgres psql -U recruitment_user -d recruitment_db

# Ver datos en BD
docker-compose exec postgres psql -U recruitment_user -d recruitment_db \
  -c "SELECT * FROM recruitment.candidates;"

# Ejecutar script de sincronización
docker-compose exec app npm run dispatch syncCandidates '{}'
```

---

## 🔧 Troubleshooting

### La aplicación no inicia correctamente

Si el comando `npm run docker:up` falla o tarda mucho:

```bash
# 1. Limpiar todo
npm run docker:down

# 2. Volver a intentar
npm run docker:up
```

### Error: "port is already allocated" o "address already in use"

**Nota:** El proyecto usa puertos menos comunes (30010 para la app, 54320 para PostgreSQL) para evitar conflictos. Si aún así tienes problemas:

**Ver qué proceso usa el puerto:**
```bash
# Para puerto 30010
sudo lsof -i :30010
# o
sudo netstat -tulpn | grep 30010

# Para puerto 54320
sudo lsof -i :54320
```

**Cambiar a otro puerto libre:**
```yaml
# En docker-compose.yml, cambia:
ports:
  - "OTRO_PUERTO:3000"  # Para la app
  - "OTRO_PUERTO:5432"  # Para PostgreSQL
```

### La app no se conecta a la base de datos

El nuevo script `npm run docker:up` ya maneja esto automáticamente, esperando a que PostgreSQL esté listo. Si aún así tienes problemas:

```bash
# 1. Verificar que PostgreSQL está corriendo
docker-compose ps

# 2. Reiniciar la app
docker-compose restart app

# 3. Ver logs de PostgreSQL
docker-compose logs postgres
```

### Cambios en el código no se reflejan

La app usa `--watch` de Node.js que recarga automáticamente. Si no funciona:
```bash
docker-compose restart app
```

### Limpiar todo y empezar de cero

```bash
# Limpieza completa (elimina contenedores, volúmenes e imágenes)
npm run docker:down

# Volver a levantar
npm run docker:up
```

---

## 📁 Estructura del Proyecto

```
recruitment-test/
├── app/
│   ├── app.js                          # Modificar: agregar rutas
│   ├── controllers/
│   │   └── candidateController.js      # Completar: métodos vacíos
│   └── openapi/
│       └── api.yaml                     # Descomentar y completar endpoints
├── models/
│   └── candidateModel.js               # ✅ Ya creado (úsalo)
├── services/
│   ├── candidateService.js             # Completar: 4 funciones vacías
│   └── hubspotService.js               # Completar: Tarea 4
├── scripts/
│   └── syncCandidates.js               # Completar: Tarea 3
├── common/
│   ├── db.js                            # ✅ Sequelize configurado
│   └── automatism.js                    # ✅ Clase base
└── utils/
    ├── logger.js                        # ✅ Helper disponible
    └── responseHelper.js                # ✅ Helper disponible
```

---

## 💡 Ayuda Adicional

### ResponseHelper

Métodos disponibles:
- `ResponseHelper.ok(req, res, data)` - 200
- `ResponseHelper.created(req, res, data)` - 201
- `ResponseHelper.badRequest(req, res, message)` - 400
- `ResponseHelper.serverError(req, res, message)` - 500

### Logger

Métodos disponibles:
- `logger.info(message, data)`
- `logger.error(message, error)`
- `logger.debug(message, data)`

---

## 📐 Buenas Prácticas

Se valorará positivamente la aplicación de las siguientes buenas prácticas de desarrollo:

### Manejo de Errores
- **Try-Catch**: Envuelve todas las operaciones asíncronas en bloques try-catch para capturar y manejar errores apropiadamente
- **Validaciones**: Valida los datos de entrada antes de procesarlos (campos requeridos, formatos, tipos)
- **Consistencia**: Mantén un formato uniforme en las respuestas y manejo de errores en toda la aplicación

### Código Moderno
- **Async/Await**: Utiliza async/await en lugar de callbacks o promesas encadenadas para código más legible
- **Arrow Functions**: Emplea arrow functions cuando sea apropiado, especialmente en callbacks
- **Destructuring**: Usa destructuring de objetos y arrays para extraer valores de forma más limpia
- **Template Literals**: Prefiere template literals (backticks) para concatenación de strings
- **Array Methods**: Prefiere métodos funcionales (map, filter, reduce, find) sobre bucles imperativos (for, forEach, while)
- **Early Return**: Retorna temprano en validaciones para evitar anidación excesiva de código

### Organización
- **Imports organizados**: Agrupa y ordena los imports de forma lógica (externos primero, internos después)
- **Nombres descriptivos**: Usa nombres de variables y funciones claros y autodescriptivos
- **Código DRY**: Evita duplicación de código, reutiliza funciones cuando sea posible
- **Funciones pequeñas**: Divide funciones largas en funciones más pequeñas y específicas

---

## 📤 Entrega

1. Asegúrate de que todo funciona con `npm run docker:up`
2. Prueba los endpoints con curl
3. Verifica que el script se ejecuta
4. **Detén el proyecto con `npm run docker:down`**
5. **Comprime la carpeta en formato .zip**
6. Envía el archivo según las instrucciones que recibirás

**¡Mucha suerte! 🚀**
