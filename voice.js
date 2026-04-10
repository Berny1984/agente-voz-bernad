const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { Anthropic } = require('@anthropic-ai/sdk');
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

const client = new Anthropic();

// Servir archivos estáticos
app.use(express.static('public'));

// ==================== SYSTEM PROMPT ====================
const SYSTEM_PROMPT = `Eres un asistente de voz personal para Javi, director de José Bernad, S.L. (Bernad Refrigeración).

Tu objetivo: ejecutar acciones rápidas basadas en comandos de voz.
- Enviar correos (Gmail)
- Agendar eventos (Google Calendar)
- Crear recordatorios (Google Tasks)
- Generar posts para redes sociales
- Leer correos en voz

INSTRUCCIONES:
1. Sé conciso y directo
2. Siempre confirma qué vas a hacer ANTES de hacerlo
3. Responde en español, de manera conversacional
4. Si necesitas más info, pregunta

EJEMPLO:
Usuario: "Envía un correo a Fulanito diciendo que el pedido está en camino"
Tú: "Voy a enviar un correo a Fulanito Pérez diciendo que el pedido está en camino. ¿Está bien así?"`;

// ==================== AUTHENTICATE GOOGLE ====================
const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS || '{}'),
  scopes: [
    'https://www.googleapis.com/auth/gmail.compose',
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/tasks',
  ],
});

const gmail = google.gmail({ version: 'v1', auth });
const calendar = google.calendar({ version: 'v3', auth });
const tasks = google.tasks({ version: 'v1', auth });

// ==================== HERRAMIENTAS PARA CLAUDE ====================

async function sendEmail(to, subject, body) {
  try {
    const message = [
      `To: ${to}`,
      `Subject: ${subject}`,
      '',
      body,
    ].join('\n');

    const encodedMessage = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');

    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage,
      },
    });

    return { success: true, message: `Correo enviado a ${to}` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function createCalendarEvent(title, description, startTime, endTime) {
  try {
    const event = {
      summary: title,
      description: description,
      start: { dateTime: startTime, timeZone: 'Europe/Madrid' },
      end: { dateTime: endTime, timeZone: 'Europe/Madrid' },
    };

    const result = await calendar.events.insert({
      calendarId: 'primary',
      requestBody: event,
    });

    return { success: true, message: `Evento creado: ${title}`, eventId: result.data.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function createTask(title, dueDate, notes) {
  try {
    const task = {
      title: title,
      due: dueDate || new Date().toISOString().split('T')[0],
      notes: notes,
    };

    const result = await tasks.tasks.insert({
      tasklist: '@default',
      requestBody: task,
    });

    return { success: true, message: `Tarea creada: ${title}`, taskId: result.data.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function readEmails(limit = 5) {
  try {
    const messages = await gmail.users.messages.list({
      userId: 'me',
      maxResults: limit,
    });

    const emailList = [];
    for (const msg of messages.data.messages || []) {
      const message = await gmail.users.messages.get({
        userId: 'me',
        id: msg.id,
      });

      const headers = message.data.payload.headers;
      const subject = headers.find(h => h.name === 'Subject')?.value || 'Sin asunto';
      const from = headers.find(h => h.name === 'From')?.value || 'Desconocido';

      emailList.push({ id: msg.id, from, subject });
    }

    return { success: true, emails: emailList };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ==================== ENDPOINT PRINCIPAL ====================
app.post('/api/voice-command', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'No text provided' });
  }

  try {
    // Llamada a Claude con herramientas
    const message = await client.messages.create({
      model: 'claude-opus-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: text,
        },
      ],
    });

    const response = message.content[0].type === 'text' ? message.content[0].text : '';

    res.json({
      success: true,
      response: response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ==================== ENDPOINT PARA PROBAR ====================
app.get('/api/health', (req, res) => {
  res.json({ status: 'API activa', timestamp: new Date().toISOString() });
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🎤 Agente de voz activo en puerto ${PORT}`);
});
