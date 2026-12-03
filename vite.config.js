import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    define: {
        global: 'window'
    },
    resolve: {
        dedupe: ['react-router', 'react-router-dom', 'react-intl'],
        alias: {
            '~react-admin-base-bootstrap': 'react-admin-base-bootstrap',
            '~prismjs': 'prismjs',
            '~nprogress': 'nprogress',
            '~sweetalert2': 'sweetalert2',
            '~@fortawesome': '@fortawesome',
            '~tingle.js': 'tingle.js',
            '~cropperjs': 'cropperjs',
        },
    },
});
