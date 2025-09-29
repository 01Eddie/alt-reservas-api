module.exports = {
    apps: [
      {
        name: 'nestjs-starter',
        script: 'dist/main.js',
        instances: 'max',// 'max', // Usa todos los núcleos disponibles
        exec_mode: 'cluster', // balanceo de carga
        watch: false,
        max_memory_restart: '500M', // reinicia si pasa de 500MB de RAM
        env: {
          NODE_ENV: 'development',
        },
        env_production: {
          NODE_ENV: 'production',
        },
      },
    ],
  };