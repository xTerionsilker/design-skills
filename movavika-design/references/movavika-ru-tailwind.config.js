// Measured with designlang: https://designlang.app
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(227, 100%, 97%)',
            '100': 'hsl(227, 100%, 94%)',
            '200': 'hsl(227, 100%, 86%)',
            '300': 'hsl(227, 100%, 76%)',
            '400': 'hsl(227, 100%, 64%)',
            '500': 'hsl(227, 100%, 50%)',
            '600': 'hsl(227, 100%, 40%)',
            '700': 'hsl(227, 100%, 32%)',
            '800': 'hsl(227, 100%, 24%)',
            '900': 'hsl(227, 100%, 16%)',
            '950': 'hsl(227, 100%, 10%)',
            DEFAULT: '#0034f5'
        },
        secondary: {
            '50': 'hsl(117, 95%, 97%)',
            '100': 'hsl(117, 95%, 94%)',
            '200': 'hsl(117, 95%, 86%)',
            '300': 'hsl(117, 95%, 76%)',
            '400': 'hsl(117, 95%, 64%)',
            '500': 'hsl(117, 95%, 50%)',
            '600': 'hsl(117, 95%, 40%)',
            '700': 'hsl(117, 95%, 32%)',
            '800': 'hsl(117, 95%, 24%)',
            '900': 'hsl(117, 95%, 16%)',
            '950': 'hsl(117, 95%, 10%)',
            DEFAULT: '#75fb6d'
        },
        accent: {
            '50': 'hsl(217, 89%, 97%)',
            '100': 'hsl(217, 89%, 94%)',
            '200': 'hsl(217, 89%, 86%)',
            '300': 'hsl(217, 89%, 76%)',
            '400': 'hsl(217, 89%, 64%)',
            '500': 'hsl(217, 89%, 50%)',
            '600': 'hsl(217, 89%, 40%)',
            '700': 'hsl(217, 89%, 32%)',
            '800': 'hsl(217, 89%, 24%)',
            '900': 'hsl(217, 89%, 16%)',
            '950': 'hsl(217, 89%, 10%)',
            DEFAULT: '#2373f2'
        },
        'neutral-50': '#1a1a1a',
        'neutral-100': '#232323',
        'neutral-200': '#ffffff',
        'neutral-300': '#f3f3f3',
        'neutral-400': '#000000',
        'neutral-500': '#a8a8a8',
        'neutral-600': '#cfcfcf',
        'neutral-700': '#767676',
        'neutral-800': '#4f4f4f',
        background: '#ffffff',
        foreground: '#232323'
    },
    fontFamily: {
        body: [
            'Aeroport',
            'sans-serif'
        ],
        heading: [
            'normalidad-ultraextended',
            'sans-serif'
        ]
    },
    fontSize: {
        '0': [
            '0px',
            {
                lineHeight: '28px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '14.5px',
                letterSpacing: '0.566667px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '19': [
            '19px',
            {
                lineHeight: '28px'
            }
        ],
        '53.3333': [
            '53.3333px',
            {
                lineHeight: '64px',
                letterSpacing: '2.66667px'
            }
        ],
        '24.6667': [
            '24.6667px',
            {
                lineHeight: '30.8333px',
                letterSpacing: '1.23333px'
            }
        ],
        '20.6667': [
            '20.6667px',
            {
                lineHeight: '26.8667px'
            }
        ],
        '16.6667': [
            '16.6667px',
            {
                lineHeight: '21.6667px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ],
        '12.6667': [
            '12.6667px',
            {
                lineHeight: '18.3667px'
            }
        ],
        '11.3333': [
            '11.3333px',
            {
                lineHeight: '16.4333px',
                letterSpacing: '0.566667px'
            }
        ]
    },
    spacing: {
        '0': '5px',
        '1': '8px',
        '2': '11px',
        '3': '15px',
        '4': '16px',
        '5': '18px',
        '6': '21px',
        '7': '24px',
        '8': '32px',
        '9': '43px',
        '10': '53px',
        '11': '80px',
        '12': '91px',
        '13': '171px',
        '14': '187px',
        '15': '280px'
    },
    borderRadius: {
        sm: '3px',
        md: '7px',
        r11: '11px',
        lg: '16px',
        xl: '21px',
        r32: '32px',
        r37: '37px',
        r50: '50px',
        full: '60px'
    },
    screens: {
        sm: '576px',
        md: '768px',
        lg: '992px',
        '1200px': '1200px',
        xl: '1230px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '75': '0.075s',
        '170': '0.17s',
        '200': '0.2s',
        '250': '0.25s',
        '300': '0.3s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.65, 0.05, 0.36, 1)',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '16px'
    },
    maxWidth: {
        container: '1920px'
    }
},
  },
};
