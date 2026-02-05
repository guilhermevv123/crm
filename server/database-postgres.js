import pg from 'pg';
const { Pool } = pg;

// PostgreSQL connection pool
const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'dimond_crm',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    max: 20, // Maximum number of clients in the pool
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Test connection
pool.on('error', (err) => {
    console.error('Unexpected error on idle PostgreSQL client', err);
});

// Initialize database schema
async function initDatabase() {
    const client = await pool.connect();
    
    try {
        // Users table
        await client.query(`
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                whatsapp_id TEXT,
                name TEXT,
                created_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())
            )
        `);

        // Chats table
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

        // Messages table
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

        // Profile pictures cache
        await client.query(`
            CREATE TABLE IF NOT EXISTS profile_pictures (
                jid TEXT PRIMARY KEY,
                url TEXT,
                cached_at BIGINT DEFAULT EXTRACT(EPOCH FROM NOW())
            )
        `);

        // Create indexes for performance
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

        console.log('✅ PostgreSQL Database initialized successfully');
    } catch (err) {
        console.error('❌ Error initializing database:', err);
        throw err;
    } finally {
        client.release();
    }
}

// CRUD Operations

export async function saveUser(userId, whatsappId = null, name = null) {
    try {
        await pool.query(`
            INSERT INTO users (id, whatsapp_id, name)
            VALUES ($1, $2, $3)
            ON CONFLICT (id) DO UPDATE
            SET whatsapp_id = COALESCE($2, users.whatsapp_id),
                name = COALESCE($3, users.name)
        `, [userId, whatsappId, name]);
    } catch (err) {
        console.error('Error saving user:', err);
    }
}

export async function saveChat(userId, chatData) {
    try {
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
    } catch (err) {
        console.error('Error saving chat:', err);
    }
}

export async function saveMessage(userId, chatId, messageData) {
    try {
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
    } catch (err) {
        console.error('Error saving message:', err);
    }
}

export async function getChats(userId, limit = 20, offset = 0) {
    try {
        const result = await pool.query(`
            SELECT * FROM chats 
            WHERE user_id = $1
            ORDER BY last_message_timestamp DESC NULLS LAST
            LIMIT $2 OFFSET $3
        `, [userId, limit, offset]);

        return result.rows.map(chat => ({
            id: chat.id,
            name: chat.name,
            phoneNumber: chat.phone_number,
            isGroup: chat.is_group,
            unreadCount: chat.unread_count,
            lastMessageTimestamp: chat.last_message_timestamp,
            avatar: chat.avatar_url,
            createdAt: chat.created_at,
            updatedAt: chat.updated_at
        }));
    } catch (err) {
        console.error('Error getting chats:', err);
        return [];
    }
}

export async function getMessages(userId, chatId, limit = 50, offset = 0) {
    try {
        const result = await pool.query(`
            SELECT * FROM messages 
            WHERE chat_id = $1 AND user_id = $2
            ORDER BY timestamp ASC
            LIMIT $3 OFFSET $4
        `, [chatId, userId, limit, offset]);

        return result.rows.map(msg => ({
            id: msg.id,
            text: msg.content,
            mediaType: msg.message_type,
            mediaUrl: msg.media_url,
            fileName: msg.file_name,
            sender: msg.sender,
            timestamp: msg.timestamp,
            status: msg.status
        }));
    } catch (err) {
        console.error('Error getting messages:', err);
        return [];
    }
}

export async function getChatById(userId, chatId) {
    try {
        const result = await pool.query(`
            SELECT * FROM chats 
            WHERE id = $1 AND user_id = $2
        `, [chatId, userId]);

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
    } catch (err) {
        console.error('Error getting chat:', err);
        return null;
    }
}

export async function saveProfilePicture(jid, url) {
    try {
        await pool.query(`
            INSERT INTO profile_pictures (jid, url)
            VALUES ($1, $2)
            ON CONFLICT (jid) DO UPDATE
            SET url = $2,
                cached_at = EXTRACT(EPOCH FROM NOW())
        `, [jid, url]);
    } catch (err) {
        console.error('Error saving profile picture:', err);
    }
}

export async function getProfilePicture(jid) {
    try {
        const result = await pool.query(`
            SELECT url FROM profile_pictures WHERE jid = $1
        `, [jid]);
        
        return result.rows[0]?.url || null;
    } catch (err) {
        console.error('Error getting profile picture:', err);
        return null;
    }
}

export async function getMessageCount(userId, chatId) {
    try {
        const result = await pool.query(`
            SELECT COUNT(*) as count FROM messages 
            WHERE chat_id = $1 AND user_id = $2
        `, [chatId, userId]);
        
        return parseInt(result.rows[0]?.count || 0);
    } catch (err) {
        console.error('Error getting message count:', err);
        return 0;
    }
}

// Initialize on import
initDatabase().catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
});

export { pool, initDatabase };
