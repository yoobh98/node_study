module.exports = {
    apps: [
        {
            name: 'main',
            script: 'main.js',
            watch: true,
            ignore_watch: ['data', 'node_modules', 'logs'],
            instances: 1,
            exec_mode: 'fork',
            env: { PORT: 3001 },
            kill_timeout: 5000,
            exp_backoff_restart_delay: 2000,
            shutdown_with_message: true,
        },
    ],
};
