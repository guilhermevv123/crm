
import 'dotenv/config'; // Load environment variables
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import baileys from '@whiskeysockets/baileys';
const makeWASocket = baileys.default || baileys;
const { DisconnectReason, useMultiFileAuthState } = baileys;
import pino from 'pino';
import fs from 'fs';
import path from 'path';
import { 
    saveUser, 
    saveChat, 
    saveMessage, 
    saveContact, 
    getChats, 
    getMessages, 
    getChatById,
    getContact,
    saveProfilePicture,
    getProfilePicture,
    initDatabase 
} from './database.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});


// Global Error Handling to prevent crashes
process.on('uncaughtException', (err) => {
    console.error('CRITICAL: Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('CRITICAL: Unhandled Rejection at:', promise, 'reason:', reason);
});

// Map to store sessions: userId -> socket (Baileys instance)
const sessions = new Map();
// Map to store active frontend sockets: userId -> socket.io instance
const activeSockets = new Map();
// Map to store the last QR code: userId -> qr string
const lastQrCodes = new Map();


// Helper to extract message data from Baileys message
function extractMessageData(msg) {
    const message = msg.message;
    let text = '';
    let messageType = 'text';
    let mediaUrl = null;
    let fileName = null;

    if (message?.conversation) {
        text = message.conversation;
    } else if (message?.extendedTextMessage?.text) {
        text = message.extendedTextMessage.text;
    } else if (message?.imageMessage) {
        text = message.imageMessage.caption || '[Imagem]';
        messageType = 'image';
        mediaUrl = message.imageMessage.url;
    } else if (message?.videoMessage) {
        text = message.videoMessage.caption || '[Vídeo]';
        messageType = 'video';
        mediaUrl = message.videoMessage.url;
    } else if (message?.audioMessage) {
        text = '[Áudio]';
        messageType = 'audio';
        mediaUrl = message.audioMessage.url;
    } else if (message?.stickerMessage) {
        text = '[Figurinha]';
        messageType = 'sticker';
        mediaUrl = message.stickerMessage.url;
    } else if (message?.documentMessage) {
        text = `[Documento: ${message.documentMessage.fileName || 'arquivo'}]`;
        messageType = 'document';
        mediaUrl = message.documentMessage.url;
        fileName = message.documentMessage.fileName;
    } else if (message?.reactionMessage) {
        text = `[Reação: ${message.reactionMessage.text}]`;
        messageType = 'reaction';
    } else if (message?.protocolMessage) {
        text = '[Mensagem de Protocolo]'; // Usually deleted messages or history sync
        messageType = 'protocol';
    } else if (message?.viewOnceMessageV2) {
        const viewOnce = message.viewOnceMessageV2.message;
        if (viewOnce?.imageMessage) {
            text = '[Foto de Visualização Única]';
            messageType = 'image';
        } else if (viewOnce?.videoMessage) {
            text = '[Vídeo de Visualização Única]';
            messageType = 'video';
        } else {
            text = '[Mídia de Visualização Única]';
        }
    } else {
        // Fallback for unknown types - try to find SOME text
        text = '[Mensagem]'; // Generic fallback is better than "unsupported"
        console.log('Unknown message type:', Object.keys(message || {})[0]);
    }

    return {
        content: text,
        messageType,
        mediaUrl,
        fileName
    };
}


async function createSession(userId, socket) {
  // Helper to get profile pic (with database cache)
  const getProfilePic = async (jid, sock) => {
      const cached = getProfilePicture(jid);
      if (cached !== null) return cached;
      return null;
  };

  // Helper to emit conversations from database
  const emitConversations = async (targetSocket) => {
      // Default to the currently active socket for this user if not specified
      const socketToUse = targetSocket || activeSockets.get(userId);
      if (!socketToUse) {
          console.warn(`[${userId}] No active socket to emit conversations to.`);
          return;
      }

      try {
          console.log(`[${userId}] Emitting historic conversations...`);
          const chats = await Promise.resolve(getChats(userId, 100, 0));
          const formattedChats = [];
          
          for (const c of chats) {
              try {
                  const msgs = await Promise.resolve(getMessages(userId, c.id, 20));
                  const lastMsg = msgs[msgs.length - 1];
                  const content = lastMsg?.text || '';
                  
                  // Fetch updated profile pic if missing or old (basic caching strategy could be improved)
                  let profilePicUrl = await getProfilePic(c.id);
                  if (!profilePicUrl) {
                      try {
                          profilePicUrl = await sock.profilePictureUrl(c.id, 'image').catch(() => null);
                          if (profilePicUrl) {
                              saveProfilePicture(c.id, profilePicUrl);
                          }
                      } catch (e) {
                          // Ignore privacy errors
                      }
                  }

                  formattedChats.push({
                      id: c.id,
                      name: c.name,
                      phoneNumber: c.phoneNumber,
                      unreadCount: c.unreadCount || 0,
                      lastMessage: content,
                      timestamp: lastMsg?.timestamp ? new Date(Number(lastMsg.timestamp) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
                      isGroup: c.isGroup,
                      avatar: profilePicUrl,
                      messages: msgs.map(m => ({
                          id: m.id,
                          text: m.text,
                          mediaType: m.message_type,
                          mediaUrl: m.mediaUrl,
                          fileName: m.fileName,
                          sender: m.sender,
                          timestamp: m.timestamp ? new Date(Number(m.timestamp) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
                          status: m.status
                      }))
                  });
              } catch (chatErr) {
                  console.error(`Error processing chat ${c.id}:`, chatErr);
              }
          }
          
          const BATCH_SIZE = 50;
          for (let i = 0; i < formattedChats.length; i += BATCH_SIZE) {
              const batch = formattedChats.slice(i, i + BATCH_SIZE);
              socketToUse.emit('conversations', batch);
              if (i + BATCH_SIZE < formattedChats.length) {
                  await new Promise(resolve => setTimeout(resolve, 50));
              }
          }
          console.log(`[${userId}] Sent ${formattedChats.length} conversations from database`);
      } catch (err) {
          console.error("Critical Error in emitConversations:", err);
      }
  };

  // Check if session already exists and is active
  if (sessions.has(userId)) {
      console.log(`[${userId}] Session already exists, reusing...`);
      const existingSock = sessions.get(userId);
      
      // Update the active socket for this user
      activeSockets.set(userId, socket);

      // Re-emit data to the new socket connection
      emitConversations(socket).catch(err => console.error('Error re-emitting:', err));
      
      // FORCE NOTIFY FRONTEND OF STATUS
      if (existingSock?.user) {
         socket.emit('status', 'connected');
      } else {
         // If not connected, check if we have a pending QR to show
         const lastQr = lastQrCodes.get(userId);
         if (lastQr) {
             console.log(`[${userId}] Session exists but not connected, re-emitting last QR`);
             socket.emit('qr', lastQr);
         } else {
             console.log(`[${userId}] Session exists but no user and no QR. This shouldn't happen usually.`);
         }
      }
      
      return existingSock;
  }

  const authPath = path.join('auth_info_baileys', userId);
  const { state, saveCreds } = await useMultiFileAuthState(authPath);

  const sock = makeWASocket({
      logger: pino({ level: 'silent' }),
      printQRInTerminal: false,
      auth: state,
      browser: ['Whatsapp Web', 'Chrome', '3.0'],
      syncFullHistory: true, 
      // Stability settings
      connectTimeoutMs: 60_000,
      defaultQueryTimeoutMs: 60_000,
      keepAliveIntervalMs: 10_000,
      retryRequestDelayMs: 5000,
  });

  // Store the session
  sessions.set(userId, sock);
  activeSockets.set(userId, socket);

  sock.ev.on('creds.update', saveCreds);
  
  // Emit historic conversations immediately to the new socket
  emitConversations(socket);

  // If restoring from file, we might be connected already or connecting
  if (sock.user) {
      socket.emit('status', 'connected');
  }

  // Custom Store Listeners with Database
  sock.ev.on('messaging-history.set', async ({ chats, contacts, messages, isLatest }) => {
      console.log(`Syncing history for ${userId}: ${chats.length} chats, ${messages.length} messages`);
      
      // Save Chats to Database
      chats.forEach(c => {
          const isGroup = c.id.endsWith('@g.us');
          const phoneNumber = c.id.replace('@s.whatsapp.net', '').replace('@lid', '').replace('@g.us', '');
          const displayName = c.notify || c.name || c.subject || (isGroup ? "Grupo Sem Nome" : phoneNumber);
          
          saveChat(userId, {
              id: c.id,
              name: displayName,
              phoneNumber: phoneNumber,
              isGroup: isGroup,
              unreadCount: c.unreadCount || 0,
              lastMessageTimestamp: null
          });
      });

      // Update names from contacts
      if (contacts) {
          contacts.forEach(c => {
              const phoneNumber = c.id.replace('@s.whatsapp.net', '').replace('@lid', '');
              saveChat(userId, {
                  id: c.id,
                  name: c.name || c.notify || phoneNumber,
                  phoneNumber: phoneNumber,
                  isGroup: false
              });
          });
      }

      // Save Messages to Database (Batch operation)
      for (const msg of messages) {
           if (!msg.message) continue;
           const jid = msg.key.remoteJid;
           
           // Extract message data
           const msgData = extractMessageData(msg);
           saveMessage(userId, jid, {
               id: msg.key.id,
               ...msgData,
               sender: msg.key.fromMe ? 'me' : 'them',
               timestamp: msg.messageTimestamp
           });
           
           // Update chat's last message timestamp
           saveChat(userId, {
               id: jid,
               lastMessageTimestamp: msg.messageTimestamp
           });
      }

      // Emit conversations from database
      emitConversations().catch(err => console.error('Error in history sync:', err));
  });

  sock.ev.on('chats.upsert', async (newChats) => {
      newChats.forEach(c => {
          const isGroup = c.id.endsWith('@g.us');
          const phoneNumber = c.id.replace('@s.whatsapp.net', '').replace('@lid', '').replace('@g.us', '');
          const displayName = c.notify || c.name || c.subject || (isGroup ? "Grupo Sem Nome" : phoneNumber);
          
          saveChat(userId, {
              id: c.id,
              name: displayName,
              phoneNumber: phoneNumber,
              isGroup: isGroup,
              unreadCount: c.unreadCount || 0
          });
      });
      await emitConversations();
  });

  sock.ev.on('contacts.upsert', async (contacts) => {
      console.log(`[${userId}] Contacts upsert: ${contacts.length}`);
      contacts.forEach(c => {
          const phoneNumber = c.id.replace('@s.whatsapp.net', '').replace('@lid', '');
          // Update chat if we have a name/notify
          if (c.name || c.notify) {
             const displayName = c.name || c.notify || phoneNumber;
             saveChat(userId, {
                  id: c.id,
                  name: displayName,
                  phoneNumber: phoneNumber,
                  isGroup: false
              });
          }
      });
      // Optionally emit, but let's depend on next load or manual refresh for names to update 
      // to avoid flooding frontend with 1000s of contact updates
  });

  sock.ev.on('contacts.update', async (updates) => {
      updates.forEach(u => {
           if (u.name || u.notify) {
              // We need to construct minimal chat data
              const phoneNumber = u.id.replace('@s.whatsapp.net', '').replace('@lid', '');
              saveChat(userId, {
                  id: u.id,
                  name: u.name || u.notify,
                  phoneNumber: phoneNumber
              });
           }
      });
  });

  sock.ev.on('chats.update', async (updates) => {
      for (const u of updates) {
          saveChat(userId, {
              id: u.id,
              name: u.name,
              unreadCount: u.unreadCount
          });
      }
      emitConversations().catch(err => console.error('Error in chats.update:', err));
  });

  sock.ev.on('messages.upsert', async (m) => {
    if (m.type === 'notify' || m.type === 'append') {
      for (const msg of m.messages) {
         if (!msg.message) continue;
         const jid = msg.key.remoteJid;
         
         // Extract and save message to database
         const msgData = extractMessageData(msg);
         saveMessage(userId, jid, {
             id: msg.key.id,
             ...msgData,
             sender: msg.key.fromMe ? 'me' : 'them',
             timestamp: msg.messageTimestamp
         });
         
         // Update chat's last message
         saveChat(userId, {
             id: jid,
             lastMessageTimestamp: msg.messageTimestamp
         });

         // Emit to frontend (send PROCESSED data)
         const s = activeSockets.get(userId);
         if (s) {
             s.emit('new_message', {
                 id: msg.key.id,
                 remoteJid: jid,
                 fromMe: msg.key.fromMe,
                 pushName: msg.pushName,
                 ...msgData,
                 timestamp: msg.messageTimestamp
             });
         }
      }
      await emitConversations();
    }
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    // Emit events only to the active socket for this user
    const s = activeSockets.get(userId);
    if (!s) return;

    if (qr) {
        console.log(`[${userId}] QR Received`);
        lastQrCodes.set(userId, qr);
        s.emit('qr', qr);
    }

    if (connection === 'open') {
        console.log(`[${userId}] Connection OPEN`);
        lastQrCodes.delete(userId);
        s.emit('status', 'connected');
    } else if (connection === 'close') {
        const shouldReconnect = (lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut;
        const reason = (lastDisconnect?.error)?.output?.statusCode;
        
        console.log(`[${userId}] Connection CLOSED. Reason: ${reason}, Reconnecting: ${shouldReconnect}`);
        s.emit('status', shouldReconnect ? 'disconnected' : 'logged_out');
        
        if (!shouldReconnect) {
            // Only delete session if truly logged out
            sessions.delete(userId);
            activeSockets.delete(userId);
            try { sock.logout(); } catch {}
        }
    }
  });
}

// Socket.io Events
io.on('connection', (socket) => {
  console.log('Frontend connected:', socket.id);

  // Client requests to start a session for a specific user ID
  socket.on('start_session', ({ userId }) => {
    console.log(`Starting session for ${userId}`);
    createSession(userId, socket);
  });

  socket.on('send_message', async ({ userId, to, text }) => {
    const sock = sessions.get(userId);
    if (!sock) return;
    
    try {
        const id = to.includes('@s.whatsapp.net') ? to : `${to}@s.whatsapp.net`;
        await sock.sendMessage(id, { text });
    } catch (err) {
        console.error(`Error sending message for ${userId}:`, err);
    }
  });

  socket.on('logout', async ({ userId }) => {
    const sock = sessions.get(userId);
    if (sock) {
        await sock.logout();
        sessions.delete(userId);
        lastQrCodes.delete(userId);
        // Auth folder cleanup handled in connection.close handler
    }
  });
});

// Serve static files in production
const isProduction = process.env.NODE_ENV === 'production';
const distPath = path.join(path.resolve(), 'dist');
const hasDist = fs.existsSync(distPath);

if (isProduction || hasDist) {
    console.log(`[Server] Serving static files from: ${distPath}`);
    app.use(express.static(distPath));

    // Handle SPA routing
    app.get('*', (req, res) => {
        const indexPath = path.join(distPath, 'index.html');
        if (fs.existsSync(indexPath)) {
            res.sendFile(indexPath);
        } else {
            res.status(404).send('Frontend build not found. Did you run npm run build?');
        }
    });
} else {
    console.log('[Server] Running in development mode (not serving static files)');
}

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`NODE_ENV is: "${process.env.NODE_ENV}"`);
    initDatabase();
});
