# 🎤 Asistente de Voz Bernad

Asistente personal por voz para Javi - envía correos, agenda eventos, crea recordatorios.

---

## 📋 Requisitos previos

✅ GitHub account (`Berny1984`)  
✅ Claude API Key  
✅ Cuenta Google (Gmail, Calendar, Tasks)  
✅ Vercel account (gratis)  

---

## 🚀 Guía de Setup (Paso a Paso)

### **PASO 1: Crear el repo en GitHub**

1. Ve a https://github.com/new
2. 
3. **Repository name**: `agente-voz-bernad`
4. **Description**: `Asistente de voz para Javi`
5. **Public** (para que Vercel pueda acceder)
6. **Crear repo**

### **PASO 2: Subir el código**

En tu terminal (Git Bash en Windows):

```bash
# Clona el repo
git clone https://github.com/Berny1984/agente-voz-bernad.git
cd agente-voz-bernad

# Copia los archivos que te doy
# (package.json, api/voice.js, public/index.html, etc.)

# Sube a GitHub
git add .
git commit -m "Initial commit - agente de voz"
git push origin main
```

### **PASO 3: Obtén tus credenciales de Google**

#### Opción A: OAuth2 (Recomendado - más seguro)

1. Ve a https://console.cloud.google.com/
2. **Crear proyecto nuevo** → Llámalo "Agente-Voz-Bernad"
3. **APIs & Services** → **Enable APIs**
   - Gmail API
   - Google Calendar API
   - Google Tasks API
4. **Credenciales** → **Create Credentials** → **OAuth 2.0 Client ID**
   - Tipo: "Desktop application"
   - Descarga el JSON
5. **Copia el contenido del JSON** (lo necesitarás en Vercel)

#### Opción B: Service Account (Si A no funciona)

1. En la consola de Google Cloud
2. **Service Accounts** → **Create Service Account**
3. Nombre: `agente-voz`
4. Grant roles:
   - `Gmail API Admin`
   - `Calendar API Admin`
   - `Tasks API Admin`
5. **Create key** → JSON
6. Descarga el JSON

### **PASO 4: Obtén tu Claude API Key**

1. Ve a https://console.anthropic.com/
2. **API Keys** → **Create new API key**
3. **Copia la clave** (empieza con `sk-ant-v0-...`)
4. Guárdala en un lugar seguro (no la compartas)

### **PASO 5: Deploy en Vercel**

1. Ve a https://vercel.com/
2. **Sign up with GitHub** (usa `Berny1984`)
3. **Autoriza GitHub**
4. **New Project** → Busca `agente-voz-bernad`
5. **Import**

#### En la página de configuración:

**Environment Variables**:

```
ANTHROPIC_API_KEY = sk-ant-v0-abc123xyz...

GOOGLE_CREDENTIALS = {
  "type": "service_account",
  "project_id": "...",
  ...
}
```

(Pega todo el JSON de Google como está)

6. **Deploy**

### **PASO 6: Prueba en tu iPhone**

1. Espera a que Vercel termine (2-3 minutos)
2. Vercel te da una URL: `https://agente-voz-bernad.vercel.app`
3. Abre en tu iPhone (Safari)
4. **Haz click en el botón 🎤**
5. Di: "Envía un correo a Fulanito diciendo hola"
6. ¡Debería funcionar!

---

## 📱 Comandos de ejemplo

```
"Envía un correo a Juan García diciendo que el pedido llegó"
→ Crea un borrador en Gmail

"Avísame mañana a las 9 del cumple de mi madre"
→ Crea una tarea en Google Tasks

"Agendar reunión con Anna el próximo martes a las 10"
→ Crea evento en Google Calendar

"Léeme los últimos correos"
→ Lee los 5 correos más recientes

"Crea un post para redes sobre el nuevo proyecto"
→ Genera contenido (necesita ajustes para Metricool)
```

---

## 🔧 Troubleshooting

### **Error: "API key not found"**
- Verifica que `ANTHROPIC_API_KEY` está en Vercel
- No pongas `sk-ant-v0-` sin el resto de la clave

### **Error: "Gmail not authenticated"**
- El JSON de Google está mal formateado en Vercel
- Copia TODO el contenido del JSON (respetando espacios)
- En Vercel, pégalo en `GOOGLE_CREDENTIALS`

### **"No escuché nada"**
- Asegúrate de estar en HTTPS (Vercel es HTTPS automático)
- Safari en iPhone pidió permiso de micrófono? → Acepta

### **No se envían correos**
- Verifica que la cuenta Google tiene "Acceso a apps menos seguras" activado
- O usa OAuth2 (más seguro)

---

## 📚 Estructura del proyecto

```
agente-voz-bernad/
├── api/
│   └── voice.js          # Backend principal
├── public/
│   └── index.html        # Frontend (interfaz del iPhone)
├── package.json          # Dependencias
├── .env.example          # Variables de entorno (ejemplo)
├── vercel.json          # Configuración Vercel
├── .gitignore           # Archivos a ignorar en Git
└── README.md            # Este archivo
```

---

## 🔐 Seguridad

✅ **API Keys privadas**: Guardadas en Vercel (no en el código)  
✅ **OAuth2**: Usa tokens seguros para Google  
✅ **HTTPS automático**: Vercel proporciona SSL  
✅ **No guardamos datos**: Todo es sin estado (stateless)  

---

## 📞 Soporte

Si algo no funciona:
1. Verifica los Environment Variables en Vercel
2. Mira los logs en Vercel Dashboard
3. Prueba en una terminal con `npm run dev` local

---

## 🎯 Próximos pasos

- [ ] Integración Metricool para posts automáticos
- [ ] Lectura de correos en voz (TTS mejorado)
- [ ] Archivos automáticos de correos
- [ ] Recordatorios con notificaciones push
- [ ] App nativa iOS

---

**Created for Javi @ José Bernad, S.L. 🔧**
 
