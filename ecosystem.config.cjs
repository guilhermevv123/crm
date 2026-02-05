module.exports = {
  apps: [{
    name: 'whatsapp-crm-backend',
    script: 'server/index.js',
    watch: false,
    instances: 1,
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s',
    max_memory_restart: '500M',
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    env: {
      NODE_ENV: process.env.NODE_ENV || 'production'
    }
  }]
};
