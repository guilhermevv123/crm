

import React, { useState, useEffect, useMemo } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import io, { Socket } from 'socket.io-client';
import { Chat, Message } from '../types';
import { MessageBubble } from '../components/MessageBubble';

const ChatPage: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [qrCode, setQrCode] = useState<string>('');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showQrModal, setShowQrModal] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [chats, setChats] = useState<Chat[]>([]);
  const [filter, setFilter] = useState<'all' | 'groups' | 'personal'>('all');

  const filteredChats = useMemo(() => {
    if (filter === 'all') return chats;
    if (filter === 'groups') return chats.filter(c => c.isGroup);
    if (filter === 'personal') return chats.filter(c => !c.isGroup);
    return chats;
  }, [chats, filter]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  // Get or Create a unique User ID for this browser
  const userId = useMemo(() => {
      let storedId = localStorage.getItem('crm_user_id');
      if (!storedId) {
          storedId = `user_${crypto.randomUUID().substring(0, 8)}`;
          localStorage.setItem('crm_user_id', storedId);
      }
      return storedId;
  }, []);

  // --- Socket Connection & Event Listeners ---
  useEffect(() => {
    // 1. Initialize Socket with retry limits and backoff
    const newSocket = io('http://localhost:3001', {
      reconnection: true,
      reconnectionAttempts: 5, // Stop trying after 5 attempts
      reconnectionDelay: 1000,
      reconnectionDelayMax: 10000,
      timeout: 20000,
      transports: ['websocket', 'polling'], // Try websocket first
    });
    setSocket(newSocket);

    // 2. Setup Events
    newSocket.on('connect', () => {
      console.log('Connected to backend socket');
      // Request session start for THIS user
      newSocket.emit('start_session', { userId });
    });

    newSocket.on('qr', (qr: string) => {
      console.log('Received QR');
      setQrCode(qr);
      setIsConnected(false);
    });

    newSocket.on('status', (status: string) => {
      console.log('Connection status:', status);
      if (status === 'connected') {
        setIsConnected(true);
        setQrCode('');
        // Reset chats when reconnecting to avoid duplicates
        setChats([]);
        // Keep loading=true until conversations arrive
      } else {
        setIsConnected(false);
      }
    });

    newSocket.on('user', (user: any) => {
      setCurrentUser(user);
    });

    newSocket.on('conversations', (newChats: Chat[]) => {
      console.log('Received batch:', newChats.length, 'conversations');
      setIsLoading(false); // Stop loading when first batch arrives
      // Accumulate conversations (don't replace)
      setChats(prevChats => {
        const existingIds = new Set(prevChats.map(c => c.id));
        const uniqueNew = newChats.filter(c => !existingIds.has(c.id));
        console.log('Adding', uniqueNew.length, 'new unique chats');
        return [...prevChats, ...uniqueNew];
      });
    });

    newSocket.on('error', (error: any) => {
      console.error('Socket error:', error);
    });

    newSocket.on('connect_error', (error: any) => {
      console.error('Connection error:', error);
      // Don't spam the console with repeated errors
      if (newSocket.io.reconnectionAttempts() >= 3) {
        console.warn('⚠️ Backend parece estar offline. Verifique se o servidor está rodando.');
      }
    });

    newSocket.on('reconnect_failed', () => {
      console.error('❌ Falha ao reconectar. O backend não está respondendo.');
      setIsConnected(false);
    });

    newSocket.on('new_message', (msg: any) => {
      // msg is now the PROCESSED data from backend
      const remoteJid = msg.remoteJid;
      if (!remoteJid) return;

      const newMessage: Message = {
        id: msg.id,
        text: msg.content || '',
        mediaType: msg.messageType,
        mediaUrl: msg.mediaUrl,
        fileName: msg.fileName,
        sender: msg.fromMe ? 'me' : 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered'
      };

      setChats(prevChats => {
        const existingChat = prevChats.find(c => c.id === remoteJid);
        
        if (existingChat) {
          // Update existing chat
          return prevChats.map(c => 
            c.id === remoteJid 
              ? { 
                  ...c, 
                  messages: [...c.messages, newMessage], 
                  lastMessage: newMessage.text, 
                  timestamp: newMessage.timestamp,
                  unreadCount: c.id === selectedChatId ? 0 : c.unreadCount + 1
                } 
              : c
          );
        } else {
          // Create new chat
          const newChat: Chat = {
            id: remoteJid,
            name: msg.pushName || remoteJid.split('@')[0], 
            avatar: '', 
             // We don't have avatar here immediately, but it will load on refresh or we can fetch it
            lastMessage: newMessage.text,
            unreadCount: 1,
            timestamp: newMessage.timestamp,
            online: false,
            isGroup: remoteJid.endsWith('@g.us'),
            messages: [newMessage]
          };
          return [newChat, ...prevChats];
        }
      });
    });

    // Cleanup
    return () => {
      newSocket.disconnect();
    };
  }, [userId, selectedChatId]); // Re-run if userId changes (shouldn't happen rarely)

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedChatId || !socket) return;

    // Send to backend
    socket.emit('send_message', {
        userId,
        to: selectedChatId,
        text: messageInput
    });

    // Optimistically add to UI
    const newMessage: Message = {
      id: crypto.randomUUID(),
      text: messageInput,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setChats(prev => prev.map(c => 
      c.id === selectedChatId 
        ? { ...c, messages: [...c.messages, newMessage], lastMessage: messageInput, timestamp: newMessage.timestamp } 
        : c
    ));

    setMessageInput('');
  };

  const handleDisconnect = () => {
      if(socket) socket.emit('logout', { userId });
      setIsConnected(false);
      setChats([]);
      setSelectedChatId(null);
  };

  // Select the chat object
  const selectedChat = chats.find(c => c.id === selectedChatId);

  // --- RENDER: Login Screen (Only if no data AND we have QR to show) ---
  if (!isConnected && chats.length === 0 && qrCode) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-[#128c7e] to-[#075e54]">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-[#25d366] rounded-full mx-auto flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-white text-5xl">chat</span>
            </div>
            <h1 className="text-3xl font-bold text-[#075e54] mb-2">Dimond CRM</h1>
            <p className="text-slate-600">Conecte seu WhatsApp</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-4 border-[#25d366] mb-6">
            <QRCodeSVG value={qrCode} size={256} />
          </div>

          <div className="text-left space-y-3 text-sm text-slate-600">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#25d366]">check_circle</span>
              <p>Abra o <strong>WhatsApp</strong> no seu celular</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#25d366]">check_circle</span>
              <p>Toque em <strong>Aparelhos conectados</strong></p>
            </div>
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#25d366]">check_circle</span>
              <p>Escaneie o código acima</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER: Loading Screen (while syncing chats) ---
  if (isConnected && isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-[#f0f2f5]">
        <div className="text-center space-y-4">
          <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <h2 className="text-2xl font-bold text-slate-700">Sincronizando conversas...</h2>
          <p className="text-slate-500">Aguarde enquanto carregamos suas mensagens</p>
        </div>
      </div>
    );
  }

  // --- RENDER: Chat Interface ---
  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar List */}
        <div className="w-96 flex flex-col border-r border-slate-100 bg-white z-10">
        {/* User Header */}
        <div className="p-4 bg-[#f0f2f5] flex justify-between items-center border-b border-slate-200">
           <div className="size-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-500 font-bold overflow-hidden">
             {currentUser?.id ? currentUser.id.substring(0,2) : 'EU'}
           </div>
            <div className="flex gap-4 text-slate-500 items-center">
              {!isConnected && (
                <button 
                  onClick={() => setShowQrModal(true)} 
                  className="flex items-center gap-1 text-amber-600 font-bold text-[11px] animate-pulse"
                  title="WhatsApp Desconectado"
                >
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  CONECTAR
                </button>
              )}
              <button title="Status"><span className="material-symbols-outlined">data_usage</span></button>
              <button title="Nova Conversa"><span className="material-symbols-outlined">chat</span></button>
              <button title="Desconectar" onClick={handleDisconnect}><span className="material-symbols-outlined">logout</span></button>
            </div>
        </div>

        {/* Search */}
        <div className="p-3 border-b border-slate-100 space-y-3">
           <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
              <input 
                type="text" 
                placeholder="Pesquisar..."
                className="w-full pl-10 pr-4 py-2 bg-[#f0f2f5] rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
           </div>
           
           {/* Filters */}
           <div className="flex gap-2">
               <button 
                 onClick={() => setFilter('all')}
                 className={`flex-1 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === 'all' ? 'bg-[#e7f0f9] text-primary' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
               >
                 Todos
               </button>
               <button 
                 onClick={() => setFilter('groups')}
                 className={`flex-1 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === 'groups' ? 'bg-[#e7f0f9] text-primary' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
               >
                 Grupos
               </button>
               <button 
                 onClick={() => setFilter('personal')}
                 className={`flex-1 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === 'personal' ? 'bg-[#e7f0f9] text-primary' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
               >
                 Particular
               </button>
           </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {filteredChats.length === 0 && (
               <div className="p-8 text-center text-slate-400">
                   <p>Nenhuma conversa encontrada.</p>
               </div>
           )}
           {filteredChats.map(chat => (
             <div 
               key={chat.id}
               onClick={() => setSelectedChatId(chat.id)}
               className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-[#f5f6f6] transition-colors border-b border-slate-50 ${selectedChatId === chat.id ? 'bg-[#f0f2f5]' : ''}`}
             >
                 <div className="size-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm shrink-0 overflow-hidden relative">
                    {chat.avatar ? (
                        <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                    ) : (
                        (chat.name || chat.phoneNumber || '?')[0]
                    )}
                 </div>
                 <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                       <h4 className="text-base text-[#111b21] font-normal truncate flex items-center gap-1">
                           {chat.name || chat.phoneNumber || 'Unknown'}
                           {chat.isGroup && <span className="material-symbols-outlined text-[14px] text-slate-400">group</span>}
                       </h4>
                       <span className="text-xs text-slate-400">{chat.timestamp}</span>
                    </div>
                   <div className="flex justify-between items-center">
                      <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
                      {chat.unreadCount > 0 && (
                        <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                           {chat.unreadCount}
                        </span>
                      )}
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#efeae2] relative">
         {selectedChat ? (
           <>
             <div className="h-16 bg-[#f0f2f5] px-4 py-2 flex items-center justify-between border-b border-slate-200 shrink-0">
                <div className="flex items-center gap-4 cursor-pointer">
                    <div className="size-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-500 font-bold text-sm overflow-hidden">
                       {selectedChat.avatar ? (
                            <img src={selectedChat.avatar} alt={selectedChat.name} className="w-full h-full object-cover" />
                       ) : (
                            selectedChat.name[0]
                       )}
                    </div>
                   <div>
                      <h4 className="text-base text-[#111b21] font-medium">{selectedChat.name}</h4>
                      <p className="text-xs text-slate-500">{selectedChat.phoneNumber}</p>
                   </div>
                </div>
             </div>
             
             {/* Messages */}
             <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar" style={{ backgroundImage: 'linear-gradient(rgba(229,221,213,0.9), rgba(229,221,213,0.9)), url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}>
               {selectedChat.messages.map(msg => (
  <MessageBubble key={msg.id} msg={msg} />
))}
             </div>

             {/* Input Area */}
             <div className="bg-[#f0f2f5] px-4 py-3 flex items-center gap-4">
                 <input 
                   type="text" 
                   value={messageInput}
                   onChange={(e) => setMessageInput(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                   placeholder="Mensagem"
                   className="flex-1 py-2 px-4 rounded-lg border-none focus:outline-none focus:ring-0 text-sm text-[#111b21]"
                 />
                 <button onClick={handleSendMessage} className="text-slate-500 hover:text-primary">
                    <span className="material-symbols-outlined text-2xl">send</span>
                 </button>
             </div>
           </>
         ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-10 border-b-4 border-[#25d366]">
                <h2 className="text-3xl font-light text-[#41525d] mb-4">Dimond CRM Conectado</h2>
                <p className="text-sm text-[#8696a0] max-w-md">
                   Selecione uma conversa ao lado para começar.
                </p>
            </div>
         )}
      </div>
      </div>

      {/* QR Code Reconnect Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-6">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full flex flex-col md:flex-row items-center gap-10 p-10 relative">
             <button 
                onClick={() => setShowQrModal(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-2"
             >
                <span className="material-symbols-outlined">close</span>
             </button>

             <div className="flex-1 text-center md:text-left space-y-6">
                <h2 className="text-3xl font-black text-navy-900 leading-tight">Reconectar WhatsApp</h2>
                <p className="text-slate-500 text-lg leading-relaxed">
                  Escaneie o QR Code abaixo para voltar a receber mensagens em tempo real.
                  Suas conversas antigas continuam salvas no CRM.
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-400 font-medium justify-center md:justify-start">
                   <span className="material-symbols-outlined">lock</span>
                   Sessão: {userId.substring(0, 10)}...
                </div>
             </div>
             
             <div className="flex-1 flex justify-center">
                <div className="bg-white p-6 rounded-2xl border-2 border-slate-100 shadow-xl">
                   {qrCode ? (
                      <div className="space-y-4 text-center">
                        <QRCodeSVG value={qrCode} size={256} />
                        <p className="text-xs text-primary font-bold animate-pulse">QR CODE ATIVO</p>
                      </div>
                   ) : (
                      <div className="size-64 flex items-center justify-center text-slate-400">
                          <div className="flex flex-col items-center">
                              <span className="material-symbols-outlined text-4xl mb-2 animate-spin">sync</span>
                              <p>Gerando QR Code...</p>
                          </div>
                      </div>
                   )}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
