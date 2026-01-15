/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './app.vue'
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif']
            },
            colors: {
                primary: {
                    50: '#fef3e2',
                    100: '#fde6c4',
                    200: '#fbcd89',
                    300: '#f9b44e',
                    400: '#f79b13',
                    500: '#e88504',
                    600: '#c66503',
                    700: '#a34805',
                    800: '#863a0b',
                    900: '#6f300c'
                },
                accent: {
                    50: '#eef8ff',
                    100: '#d9eeff',
                    200: '#bce2ff',
                    300: '#8dcfff',
                    400: '#57b3ff',
                    500: '#3194ff',
                    600: '#1a73f5',
                    700: '#135de1',
                    800: '#164cb6',
                    900: '#18438f'
                }
            }
        }
    },
    plugins: []
}
