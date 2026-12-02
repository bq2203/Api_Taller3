<div align="center">

# 🚀 T3_API

### Ecosistema de Ingesta de Datos y Modelos de Machine Learning

[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Django](https://img.shields.io/badge/Django-Frontend-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Flask](https://img.shields.io/badge/Flask-API-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![OpenCV](https://img.shields.io/badge/OpenCV-Vision-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)](https://opencv.org/)
[![Streamlit](https://img.shields.io/badge/Streamlit-App-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)](https://streamlit.io/)
[![Render](https://img.shields.io/badge/Render-Backend-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://render.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Frontend-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Railway](https://img.shields.io/badge/Railway-Linear_Regression-0B0D0E?style=for-the-badge&logo=railway&logoColor=white)](https://railway.com/)

**Repositorio oficial:** [github.com/bq2203/Api_Taller3](https://github.com/bq2203/Api_Taller3)

[📋 Descripción](#-descripción-del-proyecto) •
[🌐 Demos](#-despliegues-en-vivo-live-demos) •
[🏗️ Arquitectura](#️-arquitectura-del-proyecto) •
[🛠️ Módulos](#️-detalles-técnicos-de-los-módulos) •
[💻 Instalación](#-instalación-y-ejecución-local)

</div>

---

## 📋 Descripción del Proyecto

**T3_API** es un repositorio integral diseñado para abarcar el ciclo de vida completo de los datos y la inteligencia artificial. El proyecto se divide en dos grandes módulos: un pipeline de **extracción e ingesta de datos** desde múltiples fuentes (archivos planos, APIs y Web Scraping) y un portafolio de **modelos de Machine Learning y Visión Artificial** listos para producción con arquitecturas desacopladas (Cliente-Servidor) y aplicaciones monolíticas interactivas.

---

## 🌐 Despliegues en Vivo (Live Demos)

A continuación se encuentran los enlaces a los entornos productivos de cada módulo:

| Módulo / Modelo | Tipo de Arquitectura | Plataforma Backend | Plataforma Frontend | Enlaces de Acceso |
| :--- | :--- | :---: | :---: | :--- |
| **👁️ Computer Vision** | Desacoplada (API + Web) | Render | Vercel | • [🔗 App Frontend (Vercel)](https://apitaller3-frontend.vercel.app)<br>• [⚙️ API Backend (Render)](https://api-taller3-odee.onrender.com/api/health) |
| **📈 Linear Regression** | Desacoplada (API + Django) | Railway | Railway | • [🔗 App Frontend (Railway)](https://apitaller3-production-82bf8e63.up.railway.app)<br>• [⚙️ API Backend (Railway)](https://apitaller3-production.up.railway.app/docs) |
| **🌲 Random Forest** | Monolítica Interactiva | Streamlit Cloud | Streamlit Cloud | • [🚀 App Completa (Streamlit)](https://apitaller3-kjpdaggvmcskzwujfhgdrc.streamlit.app/) |
| **🤖 Chatbot** | Bot de Telegram (Local) | Local (Python) | App de Telegram | *Despliegue únicamente en entorno local* |

> 💤 **Nota:** el backend en Render usa el plan gratuito y se duerme tras 15 minutos sin uso. La primera detección puede tardar entre 30 y 60 segundos mientras despierta.

---

## 🏗️ Arquitectura del Proyecto

El repositorio está organizado de manera modular para facilitar el mantenimiento, la escalabilidad y el despliegue independiente de cada servicio:

```text
T3_API/
├── 📂 data_load/                       # Módulo ETL y Extracción de Datos
│   ├── 📂 data/                        # Datasets extraídos y procesados
│   │   ├── characters.csv
│   │   ├── dataset_ventas.csv
│   │   ├── dataset_ventas.xlsx
│   │   └── web_scraping_libros.csv
│   ├── 📓 1.load_excel.ipynb           # Ingesta desde archivos Excel
│   ├── 📓 2.load_csv.ipynb             # Ingesta y limpieza de archivos CSV
│   ├── 📓 3.load_api.ipynb             # Consumo de APIs externas
│   └── 📓 4.load_webscraping.ipynb     # Extracción de datos web (Scraping)
│
├── 📂 ml_models/                       # Módulo de Inteligencia Artificial y Despliegues
│   │
│   ├── 📂 chatbot/                     # 1. Asistente Conversacional (Local)
│   │   └── 🐍 bot.py                   # Script principal del chatbot
│   │
│   ├── 📂 computer_vision/             # 2. Detección Facial / Visión Artificial
│   │   ├── 📂 backend/                 # API REST con Flask (Render)
│   │   │   ├── 🐍 app.py
│   │   │   ├── 📄 Procfile
│   │   │   └── 📄 requirements.txt
│   │   ├── 📂 frontend/                # Interfaz Web Vanilla (Vercel)
│   │   │   ├── 📂 css/styles.css
│   │   │   ├── 📂 js/ (app.js, config.js)
│   │   │   └── 🌐 index.html
│   │   └── 📂 notebooks/               # Experimentación y modelos Haar Cascade
│   │       ├── 🖼️ faces.webp
│   │       ├── 📄 haarcascade_frontalface_default.xml
│   │       └── 📓 main.ipynb
│   │
│   ├── 📂 linear_regression/           # 3. Modelo Predictivo de Regresión Lineal
│   │   ├── 📂 backend/                 # API FastAPI contenerizada (Railway)
│   │   │   ├── 📂 model/linear_model.joblib
│   │   │   ├── 🐳 Dockerfile
│   │   │   ├── 🐍 main.py
│   │   │   ├── 🐍 train.py
│   │   │   └── 📄 requirements.txt
│   │   └── 📂 frontend/                # Aplicación Web en Django (Railway)
│   │       ├── 📂 config/              # Configuración global de Django
│   │       ├── 📂 predictor/           # App Django
│   │       │   ├── 📂 templates/predictor/  # base.html, index.html y partials/
│   │       │   ├── 📂 static/predictor/     # css/styles.css y js/app.js
│   │       │   ├── 🐍 views.py             # Vista principal y proxy hacia FastAPI
│   │       │   └── 🐍 urls.py
│   │       ├── 🐳 dockerfile
│   │       ├── 🐍 manage.py
│   │       ├── 📄 Procfile
│   │       └── 📄 requirements.txt
│   │
│   └── 📂 random_forest/               # 4. Predicción Médica con Random Forest (Streamlit)
│       ├── 📂 data/
│       │   └── 📊 dataset_medico_ampliado.csv
│       ├── 📂 models/
│       │   └── ⚙️ modelo_random_forest_ampliado.pkl
│       ├── 🐍 1.Crear_dataset.py       # Generación sintética/ampliación de datos
│       ├── 🐍 2.Entrenar_modelo.py     # Entrenamiento y serialización del modelo
│       ├── 🐍 3.Predecir_enfermedad.py # Interfaz y lógica de predicción en Streamlit
│       └── 📄 requirements.txt
│
└── 📄 .gitignore
```

---

## 🛠️ Detalles Técnicos de los Módulos

### 1. 📥 Ingesta de Datos (`data_load/`)
Cuadernos de Jupyter enfocados en la recolección de datos desde fuentes heterogéneas utilizando `pandas`, `requests` y librerías de scraping como `BeautifulSoup` o `Selenium`.

### 2. 👁️ Computer Vision (`ml_models/computer_vision/`)
* **Funcionamiento:** Detección de rostros en tiempo real con el clasificador en cascada de OpenCV (`haarcascade_frontalface_default.xml`). Muestra un cuadro sobre cada rostro, el número de rostros detectados y permite capturar una foto.
* **Arquitectura:** Como el servidor no tiene cámara, la cámara la abre el navegador del usuario y la API en Python se encarga de detectar los rostros.

```text
📷 Cámara ──► 🌐 Frontend (Vercel) ──► ⚙️ API Flask (Render)
                     ▲                         │
                     └── coordenadas de rostros ┘
```

1. El navegador abre la cámara y toma fotogramas.
2. Los envía a la API.
3. OpenCV detecta los rostros y devuelve sus coordenadas.
4. El frontend dibuja los cuadros sobre el video.

### 3. 📈 Linear Regression (`ml_models/linear_regression/`)
* **Funcionamiento:** Calculadora de precio de viviendas por metro cuadrado (**CasaPrecio**). Un modelo `LinearRegression` de scikit-learn, entrenado en `train.py` y serializado con `joblib`, estima el precio de una vivienda en pesos colombianos (COP) a partir de su superficie en m².
* **Arquitectura:** Backend en **FastAPI** empaquetado con Docker que sirve el modelo vía API REST (`main.py`), consumido por un frontend desarrollado en **Django** (`predictor`) con Bootstrap 5. Cada parte se despliega como un servicio independiente en **Railway**, a partir del mismo repositorio y apuntando a su propia carpeta (*Root Directory*).

```text
👤 Navegador ──► 🌐 Django (Railway) ──► ⚙️ FastAPI (Railway) ──► 📦 linear_model.joblib
      ▲             /api/predict/            /predict                      │
      └──────────── precio estimado ◄──────── precio_estimado ◄───────────┘
```

El navegador nunca habla directamente con FastAPI: Django actúa como intermediario y reenvía cada petición a la URL definida en la variable `FASTAPI_URL`. Por eso no es necesario configurar CORS en el backend.

**Piezas del módulo:**

| Archivo | Qué hace |
| :--- | :--- |
| `backend/train.py` | Entrena el modelo con **9 viviendas de 70 a 150 m²** (de 10 en 10) y sus precios, ajusta el `LinearRegression` y guarda `model/linear_model.joblib`. |
| `backend/main.py` | API FastAPI: carga el modelo serializado y expone los endpoints de estado y predicción. |
| `backend/Dockerfile` | Empaqueta la API para desplegarla; el servidor escucha en el puerto que asigna Railway (`$PORT`). |
| `frontend/predictor/views.py` | Renderiza la página principal y reenvía las peticiones `/api/status/` y `/api/predict/` al backend. |
| `frontend/predictor/templates/` | Plantillas con herencia: `base.html` (esqueleto), `index.html` y `partials/` (`_meta`, `_navbar`, `_form`, `_resultado`, `_footer`). |
| `frontend/predictor/static/` | `css/styles.css` y `js/app.js` (validación, llamadas a la API y formato de moneda). |

**Datos de entrenamiento:**

| Superficie (m²) | 70 | 80 | 90 | 100 | 110 | 120 | 130 | 140 | 150 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Precio (millones COP)** | 420 | 800 | 900 | 1.500 | 1.800 | 2.100 | 2.400 | 2.700 | 3.000 |

**Endpoints de la API (FastAPI):**

| Método y ruta | Descripción |
| :--- | :--- |
| `GET /` | Estado de la API (el frontend lo usa para mostrar el indicador **API activa**). |
| `GET /predict?metros_cuadrados=90` | Predicción enviando el dato en la URL. |
| `POST /predict` | Predicción enviando `{"metros_cuadrados": 90}` en formato JSON. |
| `GET /docs` | Documentación interactiva (Swagger) para probar la API. |

Ejemplo de respuesta para 90 m²:

```json
{
  "metros_cuadrados": 90,
  "precio_estimado": 1081555555.56
}
```

**La aplicación (Django) incluye:**
* Campo de superficie con validación (debe ser mayor a 0).
* Cinco botones de acceso rápido (70, 90, 110, 130 y 150 m²) que rellenan el campo y calculan automáticamente.
* Aviso cuando el valor está fuera del rango de entrenamiento (70–150 m²).
* Resultado formateado en pesos colombianos y estado de carga mientras se consulta la API.
* Indicador en la barra superior que muestra si el backend está activo (verde) o sin conexión (rojo).
* Diseño responsive con Bootstrap 5.3 y Bootstrap Icons.

**Despliegue en Railway:** se crean dos servicios desde el mismo repositorio de GitHub.

| Servicio | Root Directory | Notas |
| :--- | :--- | :--- |
| Backend (FastAPI) | `ml_models/linear_regression/backend` | Usa el `Dockerfile`. Se genera un dominio público en *Settings → Networking*. |
| Frontend (Django) | `ml_models/linear_regression/frontend` | Usa `gunicorn` y WhiteNoise para servir los archivos estáticos. Se configura con las variables de entorno de abajo. |

**Variables de entorno del frontend (producción):**

| Variable | Descripción |
| :--- | :--- |
| `SECRET_KEY` | Clave secreta de Django (valor largo y aleatorio, nunca se sube al repositorio). |
| `DEBUG` | `False` en producción. |
| `FASTAPI_URL` | URL pública del backend, con `https://` y sin `/` al final. |
| `ALLOWED_HOSTS` | Dominio del frontend (por ejemplo `.up.railway.app`). |
| `CSRF_TRUSTED_ORIGINS` | URL del frontend con `https://`. |

> ⚠️ **Aviso:** el modelo se entrenó con solo 9 datos de ejemplo, por lo que tiene fines **educativos**. Fuera del rango de 70 a 150 m² la estimación es poco fiable y no sustituye una valoración inmobiliaria real.

### 4. 🌲 Random Forest (`ml_models/random_forest/`)
* **Funcionamiento:** Sistema de apoyo al diagnóstico clínico que, a partir de **34 variables** del paciente (signos vitales, factores de riesgo y síntomas), estima la probabilidad de cinco enfermedades: **infarto, neumonía, gripe, ansiedad y gastroenteritis**.
* **Arquitectura:** Aplicación monolítica construida íntegramente en **Streamlit**. Un pipeline de tres scripts numerados genera los datos, entrena el modelo y lo sirve en una interfaz interactiva.

```text
1.Crear_dataset.py ──► 2.Entrenar_modelo.py ──► 3.Predecir_enfermedad.py
 (genera el CSV)        (entrena y guarda .pkl)     (app Streamlit)
        │                        │                         │
 data/dataset_medico_    models/modelo_random_     formulario → diagnóstico
 ampliado.csv            forest_ampliado.pkl       + probabilidades
```

**Pipeline paso a paso:**

| Script | Qué hace |
| :--- | :--- |
| `1.Crear_dataset.py` | Genera **5.000 pacientes sintéticos** (1.000 por enfermedad) con reglas clínicas: por ejemplo, el infarto tiene dolor opresivo y FC alta, la neumonía fiebre y SatO₂ baja. Guarda `data/dataset_medico_ampliado.csv` (34 variables + `diagnostico`). |
| `2.Entrenar_modelo.py` | Divide los datos en 70 % entrenamiento y 30 % prueba (estratificado), entrena un `RandomForestClassifier` de 200 árboles, muestra exactitud, reporte de clasificación, matriz de confusión e importancia de variables, y guarda `models/modelo_random_forest_ampliado.pkl`. |
| `3.Predecir_enfermedad.py` | App Streamlit: el usuario llena el formulario, el modelo calcula el diagnóstico más probable y las probabilidades de cada enfermedad. |

**Variables del dataset (34):**

| Grupo | Variables |
| :--- | :--- |
| 👤 Demográficas | edad, sexo |
| 📊 Signos vitales | frecuencia cardíaca, presión sistólica y diastólica, saturación de O₂, temperatura |
| ⚠️ Factores de riesgo | hipertensión, diabetes, colesterol alto, fumador, obesidad, antecedente cardíaco |
| ❤️ Síntomas cardíacos | dolor de pecho, dolor opresivo, dolor irradiado, palpitaciones, disnea, sudoración fría |
| 🫁 Síntomas respiratorios | tos, tos productiva, esputo con sangre, fiebre, escalofríos |
| 🧠 Neuropsiquiátricos | mareos, ansiedad (0 a 2), ataques de pánico, insomnio |
| 🤢 Digestivos | náuseas, vómitos, diarrea, dolor abdominal |
| 😴 Generales | fatiga, pérdida de apetito |

**La aplicación (Streamlit) incluye:**
* Formulario en 4 pestañas: signos vitales, factores de riesgo, síntomas cardiorrespiratorios y otros síntomas.
* Tabla de ayuda con los síntomas típicos de cada enfermedad, para probar el modelo.
* Resultado con tarjeta del diagnóstico, nivel de urgencia, porcentaje de confianza y gráfico de barras con la probabilidad de cada enfermedad.
* Recomendación orientativa según la enfermedad detectada.

> ⚠️ **Aviso:** los datos son **sintéticos** (generados por reglas, no de pacientes reales), por lo que el modelo tiene fines **educativos**. No sustituye el diagnóstico de un profesional de la salud.

### 5. 🤖 Chatbot (`ml_models/chatbot/`)
* **Funcionamiento:** Bot de **Telegram** desarrollado en Python con la librería `pyTelegramBotAPI` (`telebot`). Es un chatbot básico basado en reglas: saluda al usuario y confirma cada mensaje que recibe.
* **Arquitectura:** El script (`bot.py`) corre en la máquina local y consulta a Telegram de forma continua (*long polling*), por lo que no necesita servidor web, puertos abiertos ni despliegue en la nube. Mientras el script esté en ejecución, el bot responde.

```text
👤 Usuario (App Telegram) ──► ☁️ Servidores de Telegram ──► 🐍 bot.py (local)
          ▲                                                        │
          └──────────────────── respuesta del bot ◄────────────────┘
```

**Comportamiento del bot:**

| Entrada del usuario | Respuesta del bot |
| :--- | :--- |
| `/start` o `/help` | Mensaje de bienvenida |
| Cualquier otro texto | Repite lo que escribió y confirma que el mensaje fue recibido |

**Configuración:**
1. Crea tu bot en Telegram hablando con [@BotFather](https://t.me/BotFather) con el comando `/newbot`. Te entregará un **token**.
2. El token se guarda en la variable de entorno `TELEGRAM_TOKEN`, no dentro del código.

> 🔒 **Seguridad:** nunca subas el token a GitHub. Si se publica por error, cualquiera puede controlar tu bot; revócalo desde BotFather con `/revoke`.

**Ideas de mejora:** responder según palabras clave, agregar más comandos (`/ayuda`, `/info`) o conectar el bot con los modelos del repositorio (por ejemplo, devolver una predicción).

---

## 💻 Instalación y Ejecución Local

Sigue estos pasos para clonar y ejecutar cualquiera de los módulos en tu máquina local:

### 1. Clonar el repositorio
```bash
git clone https://github.com/bq2203/Api_Taller3.git
cd Api_Taller3
```

### 2. Crear y activar un entorno virtual
```bash
# En Windows
python -m venv .venv
.venv\Scripts\activate

# En Linux / Mac
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Ejecutar cada módulo según necesidad

#### ▶️ Módulo Random Forest (Streamlit)
Ejecuta los comandos desde la **raíz del repositorio**, porque los scripts 1 y 2 usan rutas relativas a ella:
```bash
pip install -r ml_models/random_forest/requirements.txt

# Opcional: el dataset y el modelo ya vienen incluidos en el repositorio
python ml_models/random_forest/1.Crear_dataset.py
python ml_models/random_forest/2.Entrenar_modelo.py

# Lanzar la aplicación
streamlit run ml_models/random_forest/3.Predecir_enfermedad.py
```

#### ▶️ Módulo Linear Regression (Backend + Frontend Django)
*Terminal 1 (Backend):*
```bash
cd ml_models/linear_regression/backend
pip install -r requirements.txt

# Opcional: el modelo ya viene incluido; este paso lo vuelve a entrenar
python train.py

python -m uvicorn main:app --reload --port 8000
```
Comprueba la API en `http://127.0.0.1:8000/docs`.

*Terminal 2 (Frontend):*
```bash
cd ml_models/linear_regression/frontend
pip install -r requirements.txt
python manage.py runserver 8080
```
Abre `http://127.0.0.1:8080` y verifica que el indicador superior diga **API activa**. Por defecto el frontend busca el backend en `http://127.0.0.1:8000`; si usas otro puerto, define la variable de entorno `FASTAPI_URL`.

#### ▶️ Módulo Computer Vision (Backend + Frontend)
*Terminal 1 (Backend):*
```bash
cd ml_models/computer_vision/backend
pip install -r requirements.txt
python app.py
```
*Terminal 2 (Frontend):*
```bash
cd ml_models/computer_vision/frontend
python -m http.server 8000
```
Abre `http://localhost:8000` y verifica que `js/config.js` apunte a `http://localhost:5000`.

#### ▶️ Módulo Chatbot
```bash
cd ml_models/chatbot
pip install pyTelegramBotAPI

# Windows (PowerShell)
$env:TELEGRAM_TOKEN="tu_token_de_botfather"
# Linux / Mac
export TELEGRAM_TOKEN="tu_token_de_botfather"

python bot.py
```
Cuando aparezca `Iniciando el bot...`, abre tu bot en Telegram y escribe `/start`. Para detenerlo, presiona `Ctrl+C`.

---

## 🤝 Contribuciones y Autoría

Desarrollado por **[bq2203](https://github.com/bq2203)**.  

