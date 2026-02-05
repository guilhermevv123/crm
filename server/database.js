import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import pg from 'pg';
const { Pool } = pg;

// Check environment
const isDevelopment = process.env.NODE_ENV !== 'production';

let db = null;
let pool = null;

// Initialize based on environment
if (isDevelopment) {
    console.log('🔧 Using SQLite for DEVELOPMENT');
    
    // SQLite for local development
    const DB_DIR = './data';
    if (!fs.existsSync(DB_DIR)) {
        fs.mkdirSync(DB_DIR, { recursive: true });
    }
    
    db = new Database(path.join(DB_DIR, 'crm.db'), { verbose: console.log });
    db.pragma('journal_mode = WAL');
    
    // Create SQLite tables
    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            whatsapp_id TEXT,
            name TEXT,
            created_at INTEGER DEFAULT (strftime('%s', 'now'))
        )
    `);
    
    db.exec(`
        CREATE TABLE IF NOT EXISTS chats (
            id TEXT NOT NULL,
            user_id TEXT NOT NULL,
            name TEXT,
            phone_number TEXT,
            is_group INTEGER DEFAULT 0,
            unread_count INTEGER DEFAULT 0,
            last_message_timestamp INTEGER,
            avatar_url TEXT,
            created_at INTEGER DEFAULT (strftime('%s', 'now')),
            updated_at INTEGER DEFAULT (strftime('%s', 'now')),
            PRIMARY KEY (id, user_id),
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    `);
    
    db.exec(`
        CREATE TABLE IF NOT EXISTS messages (
            id TEXT NOT NULL,
            chat_id TEXT NOT NULL,
            user_id TEXT NOT NULL,
            message_type TEXT DEFAULT 'text',
            content TEXT,
            media_url TEXT,
            file_name TEXT,
            sender TEXT,
            timestamp INTEGER,
            status TEXT DEFAULT 'sent',
            created_at INTEGER DEFAULT (strftime('%s', 'now')),
            PRIMARY KEY (id, chat_id, user_id),
            FOREIGN KEY (chat_id, user_id) REFERENCES chats(id, user_id),
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    `);
    
    db.exec(`
        CREATE TABLE IF NOT EXISTS profile_pictures (
            jid TEXT PRIMARY KEY,
            url TEXT,
            cached_at INTEGER DEFAULT (strftime('%s', 'now'))
        )
    `);
    
    db.exec("CREATE INDEX IF NOT EXISTS idx_messages_chat_timestamp ON messages(chat_id, user_id, timestamp DESC)");
    db.exec("CREATE INDEX IF NOT EXISTS idx_messages_user ON messages(user_id)");
    db.exec("CREATE INDEX IF NOT EXISTS idx_chats_user_updated ON chats(user_id, updated_at DESC)");
    db.exec("CREATE INDEX IF NOT EXISTS idx_profile_pictures_jid ON profile_pictures(jid)");

    
    console.log('✅ SQLite Database initialized');
    
} else {
    console.log('🚀 Using PostgreSQL for PRODUCTION');
    
    // PostgreSQL for production
    pool = new Pool({
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        database: process.env.DB_NAME || 'dimond_crm',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
    });
    
    pool.on('error', (err) => {
        console.error('Unexpected error on idle PostgreSQL client', err);
    });
    
    // Initialize PostgreSQL schema
    const initPostgres = async () => {
        const client = await pool.connect();
        try {
            await client.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    whatsapp_id TEXT,
                    name TEXT,
                    created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())
                )
            `);
            
            await client.query(`
                CREATE TABLE IF NOT EXISTS chats (
                    id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    name TEXT,
                    phone_number TEXT,
                    is_group BOOLEAN DEFAULT FALSE,
                    unread_count INTEGER DEFAULT 0,
                    last_message_timestamp BIGINT,
                    avatar_url TEXT,
                    created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW()),
                    updated_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW()),
                    PRIMARY KEY (id, user_id),
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
            `);
            
            await client.query(`
                CREATE TABLE IF NOT EXISTS messages (
                    id TEXT NOT NULL,
                    chat_id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    message_type TEXT DEFAULT 'text',
                    content TEXT,
                    media_url TEXT,
                    file_name TEXT,
                    sender TEXT,
                    timestamp BIGINT,
                    status TEXT DEFAULT 'sent',
                    created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW()),
                    PRIMARY KEY (id, chat_id, user_id),
                    FOREIGN KEY (chat_id, user_id) REFERENCES chats(id, user_id) ON DELETE CASCADE,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
            `);
            
            await client.query(`
                CREATE TABLE IF NOT EXISTS profile_pictures (
                    jid TEXT PRIMARY KEY,
                    url TEXT,
                    cached_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())
                )
            `);

            await client.query(`
                CREATE TABLE IF NOT EXISTS contacts (
                    id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    name TEXT,
                    notify TEXT,
                    phone_number TEXT,
                    created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW()),
                    updated_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW()),
                    PRIMARY KEY (id, user_id),
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                )
            `);

            
            await client.query(`
                CREATE INDEX IF NOT EXISTS idx_messages_chat_timestamp 
                ON messages(chat_id, user_id, timestamp DESC);
                
                CREATE INDEX IF NOT EXISTS idx_messages_user 
                ON messages(user_id);
                
                CREATE INDEX IF NOT EXISTS idx_chats_user_updated 
                ON chats(user_id, updated_at DESC);
                
                CREATE INDEX IF NOT EXISTS idx_profile_pictures_jid
                ON profile_pictures(jid);
            `);
            
            console.log('✅ PostgreSQL Database initialized');
        } finally {
            client.release();
        }
    };
    
    initPostgres().catch(err => {
        console.error('Failed to initialize PostgreSQL:', err);
        process.exit(1);
    });
}

// Unified CRUD operations that work with both databases

export async function saveUser(userId, whatsappId = null, name = null) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            INSERT OR REPLACE INTO users (id, whatsapp_id, name)
            VALUES (?, ?, ?)
        `);
        stmt.run(userId, whatsappId, name);
    } else {
        await pool.query(`
            INSERT INTO users (id, whatsapp_id, name)
            VALUES ($1, $2, $3)
            ON CONFLICT (id) DO UPDATE
            SET whatsapp_id = COALESCE($2, users.whatsapp_id),
                name = COALESCE($3, users.name)
        `, [userId, whatsappId, name]);
    }
}

export async function saveChat(userId, chatData) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            INSERT OR REPLACE INTO chats (
                id, user_id, name, phone_number, is_group, 
                unread_count, last_message_timestamp, avatar_url, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, strftime('%s', 'now'))
        `);
        stmt.run(
            chatData.id,
            userId,
            chatData.name,
            chatData.phoneNumber,
            chatData.isGroup ? 1 : 0,
            chatData.unreadCount,
            chatData.lastMessageTimestamp,
            chatData.avatarUrl
        );
    } else {
        await pool.query(`
            INSERT INTO chats (
                id, user_id, name, phone_number, is_group, 
                unread_count, last_message_timestamp, avatar_url, updated_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, EXTRACT(EPOCH FROM NOW()))
            ON CONFLICT (id, user_id) DO UPDATE
            SET name = COALESCE($3, chats.name),
                phone_number = COALESCE($4, chats.phone_number),
                is_group = COALESCE($5, chats.is_group),
                unread_count = COALESCE($6, chats.unread_count),
                last_message_timestamp = COALESCE($7, chats.last_message_timestamp),
                avatar_url = COALESCE($8, chats.avatar_url),
                updated_at = EXTRACT(EPOCH FROM NOW())
        `, [
            chatData.id,
            userId,
            chatData.name,
            chatData.phoneNumber,
            chatData.isGroup,
            chatData.unreadCount,
            chatData.lastMessageTimestamp,
            chatData.avatarUrl
        ]);
    }
}

export async function saveMessage(userId, chatId, messageData) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            INSERT OR REPLACE INTO messages (
                id, chat_id, user_id, message_type, content, 
                media_url, file_name, sender, timestamp, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        stmt.run(
            messageData.id,
            chatId,
            userId,
            messageData.messageType || 'text',
            messageData.content || messageData.text,
            messageData.mediaUrl,
            messageData.fileName,
            messageData.sender,
            messageData.timestamp,
            messageData.status || 'sent'
        );
    } else {
        await pool.query(`
            INSERT INTO messages (
                id, chat_id, user_id, message_type, content, 
                media_url, file_name, sender, timestamp, status
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            ON CONFLICT (id, chat_id, user_id) DO UPDATE
            SET content = $5,
                media_url = $6,
                file_name = $7,
                status = $10
        `, [
            messageData.id,
            chatId,
            userId,
            messageData.messageType || 'text',
            messageData.content || messageData.text,
            messageData.mediaUrl,
            messageData.fileName,
            messageData.sender,
            messageData.timestamp,
            messageData.status || 'sent'
        ]);
    }
}

export function getChats(userId, limit = 20, offset = 0) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT * FROM chats 
            WHERE user_id = ?
            ORDER BY last_message_timestamp DESC
            LIMIT ? OFFSET ?
        `);
        // Ensure inputs are integers
        const safeLimit = Math.floor(limit);
        const safeOffset = Math.floor(offset);
        return stmt.all(userId, safeLimit, safeOffset).map(chat => ({
            id: chat.id,
            name: chat.name,
            phoneNumber: chat.phone_number,
            isGroup: chat.is_group === 1,
            unreadCount: chat.unread_count,
            lastMessageTimestamp: chat.last_message_timestamp,
            avatar: chat.avatar_url,
            createdAt: chat.created_at,
            updatedAt: chat.updated_at
        }));
    } else {
        // For async operation in production, return promise
        return pool.query(`
            SELECT * FROM chats 
            WHERE user_id = $1
            ORDER BY last_message_timestamp DESC NULLS LAST
            LIMIT $2 OFFSET $3
        `, [userId, limit, offset]).then(result => 
            result.rows.map(chat => ({
                id: chat.id,
                name: chat.name,
                phoneNumber: chat.phone_number,
                isGroup: chat.is_group,
                unreadCount: chat.unread_count,
                lastMessageTimestamp: chat.last_message_timestamp,
                avatar: chat.avatar_url,
                createdAt: chat.created_at,
                updatedAt: chat.updated_at
            }))
        );
    }
}

export function getMessages(userId, chatId, limit = 50, offset = 0) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT * FROM messages 
            WHERE chat_id = ? AND user_id = ?
            ORDER BY timestamp ASC
            LIMIT ? OFFSET ?
        `);
        // Ensure inputs are integers
        const safeLimit = Math.floor(limit);
        const safeOffset = Math.floor(offset);
        return stmt.all(chatId, userId, safeLimit, safeOffset).map(msg => ({
            id: msg.id,
            text: msg.content,
            mediaType: msg.message_type,
            mediaUrl: msg.media_url,
            fileName: msg.file_name,
            sender: msg.sender,
            timestamp: msg.timestamp,
            status: msg.status
        }));
    } else {
        return pool.query(`
            SELECT * FROM messages 
            WHERE chat_id = $1 AND user_id = $2
            ORDER BY timestamp ASC
            LIMIT $3 OFFSET $4
        `, [chatId, userId, limit, offset]).then(result =>
            result.rows.map(msg => ({
                id: msg.id,
                text: msg.content,
                mediaType: msg.message_type,
                mediaUrl: msg.media_url,
                fileName: msg.file_name,
                sender: msg.sender,
                timestamp: msg.timestamp,
                status: msg.status
            }))
        );
    }
}

export function getChatById(userId, chatId) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT * FROM chats 
            WHERE id = ? AND user_id = ?
        `);
        const chat = stmt.get(chatId, userId);
        if (!chat) return null;
        
        return {
            id: chat.id,
            name: chat.name,
            phoneNumber: chat.phone_number,
            isGroup: chat.is_group === 1,
            unreadCount: chat.unread_count,
            lastMessageTimestamp: chat.last_message_timestamp,
            avatar: chat.avatar_url
        };
    } else {
        return pool.query(`
            SELECT * FROM chats 
            WHERE id = $1 AND user_id = $2
        `, [chatId, userId]).then(result => {
            if (result.rows.length === 0) return null;
            const chat = result.rows[0];
            return {
                id: chat.id,
                name: chat.name,
                phoneNumber: chat.phone_number,
                isGroup: chat.is_group,
                unreadCount: chat.unread_count,
                lastMessageTimestamp: chat.last_message_timestamp,
                avatar: chat.avatar_url
            };
        });
    }
}

export async function saveProfilePicture(jid, url) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            INSERT OR REPLACE INTO profile_pictures (jid, url)
            VALUES (?, ?)
        `);
        stmt.run(jid, url);
    } else {
        await pool.query(`
            INSERT INTO profile_pictures (jid, url)
            VALUES ($1, $2)
            ON CONFLICT (jid) DO UPDATE
            SET url = $2,
                cached_at = EXTRACT(EPOCH FROM NOW())
        `, [jid, url]);
    }
}

export async function getProfilePicture(jid) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT url FROM profile_pictures WHERE jid = ?
        `);
        const result = stmt.get(jid);
        return result?.url || null;
    } else {
        const result = await pool.query(`
            SELECT url FROM profile_pictures WHERE jid = $1
        `, [jid]);
        return result.rows[0]?.url || null;
    }
}

export async function saveContact(userId, contactData) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            INSERT OR REPLACE INTO contacts (
                id, user_id, name, notify, phone_number, updated_at
            ) VALUES (?, ?, ?, ?, ?, strftime('%s', 'now'))
        `);
        stmt.run(
            contactData.id,
            userId,
            contactData.name,
            contactData.notify,
            contactData.phoneNumber
        );
    } else {
        await pool.query(`
            INSERT INTO contacts (
                id, user_id, name, notify, phone_number, updated_at
            ) VALUES ($1, $2, $3, $4, $5, EXTRACT(EPOCH FROM NOW()))
            ON CONFLICT (id, user_id) DO UPDATE
            SET name = COALESCE($3, contacts.name),
                notify = COALESCE($4, contacts.notify),
                updated_at = EXTRACT(EPOCH FROM NOW())
        `, [
            contactData.id,
            userId,
            contactData.name,
            contactData.notify,
            contactData.phoneNumber
        ]);
    }
}

export async function getContact(userId, contactId) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT * FROM contacts WHERE id = ? AND user_id = ?
        `);
        const contact = stmt.get(contactId, userId);
        return contact || null;
    } else {
        const result = await pool.query(`
            SELECT * FROM contacts WHERE id = $1 AND user_id = $2
        `, [contactId, userId]);
        return result.rows[0] || null;
    }
}


export function getMessageCount(userId, chatId) {
    if (isDevelopment) {
        const stmt = db.prepare(`
            SELECT COUNT(*) as count FROM messages 
            WHERE chat_id = ? AND user_id = ?
        `);
        const result = stmt.get(chatId, userId);
        return result?.count || 0;
    } else {
        return pool.query(`
            SELECT COUNT(*) as count FROM messages 
            WHERE chat_id = $1 AND user_id = $2
        `, [chatId, userId]).then(result =>
            parseInt(result.rows[0]?.count || 0)
        );
    }
}

export function initDatabase() {
    console.log(`Database mode: ${isDevelopment ? 'SQLite (DEV)' : 'PostgreSQL (PROD)'}`);
}

export { db, pool };
