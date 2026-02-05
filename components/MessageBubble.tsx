import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  msg: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ msg }) => {
  return (
    <div className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
        <div className={`
           max-w-[70%] px-2 py-1.5 rounded-lg shadow-sm text-sm relative group
           ${msg.sender === 'me' ? 'bg-[#d9fdd3] rounded-tr-none' : 'bg-white rounded-tl-none'}
        `}>
           {/* Media Content */}
           {msg.mediaType === 'image' && msg.mediaUrl && (
               <img 
                   src={msg.mediaUrl} 
                   alt="Imagem" 
                   className="max-w-full rounded-md mb-1"
                   style={{ maxHeight: '300px' }}
               />
           )}
           {msg.mediaType === 'video' && msg.mediaUrl && (
               <video 
                   src={msg.mediaUrl} 
                   controls 
                   className="max-w-full rounded-md mb-1"
                   style={{ maxHeight: '300px' }}
               />
           )}
           {msg.mediaType === 'audio' && msg.mediaUrl && (
               <audio 
                   src={msg.mediaUrl} 
                   controls 
                   className="max-w-full mb-1"
               />
           )}
           {msg.mediaType === 'sticker' && msg.mediaUrl && (
               <img 
                   src={msg.mediaUrl} 
                   alt="Figurinha" 
                   className="max-w-[150px] rounded-md mb-1"
               />
           )}
           {msg.mediaType === 'document' && msg.mediaUrl && (
               <a 
                   href={msg.mediaUrl} 
                   download={msg.fileName}
                   className="flex items-center gap-2 text-blue-600 hover:underline mb-1"
               >
                   <span className="material-symbols-outlined">description</span>
                   {msg.fileName || 'Documento'}
               </a>
           )}
           
           {/* Text Content */}
           <span className="text-[#111b21] leading-relaxed block pr-16 pb-2 break-words">
              {msg.text}
           </span>
           
           {/* Timestamp */}
           <span className="float-right text-[10px] text-slate-500 -mt-3 flex items-center gap-1">
              {msg.timestamp}
              {msg.sender === 'me' && (
                 <span className="material-symbols-outlined text-[14px] text-blue-400">done_all</span>
              )}
           </span>
        </div>
    </div>
  );
};
