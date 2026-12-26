// Measured with designlang: https://designlang.app
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(222, 87%, 97%)',
            '100': 'hsl(222, 87%, 94%)',
            '200': 'hsl(222, 87%, 86%)',
            '300': 'hsl(222, 87%, 76%)',
            '400': 'hsl(222, 87%, 64%)',
            '500': 'hsl(222, 87%, 50%)',
            '600': 'hsl(222, 87%, 40%)',
            '700': 'hsl(222, 87%, 32%)',
            '800': 'hsl(222, 87%, 24%)',
            '900': 'hsl(222, 87%, 16%)',
            '950': 'hsl(222, 87%, 10%)',
            DEFAULT: '#2c68f0'
        },
        'neutral-50': '#111111',
        'neutral-100': '#ffffff',
        'neutral-200': '#000000',
        'neutral-300': '#444444',
        background: '#ffffff',
        foreground: '#111111'
    },
    fontFamily: {
        sans: [
            'Montserrat',
            'sans-serif'
        ],
        heading: [
            'Caveat',
            'sans-serif'
        ]
    },
    fontSize: {
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '35.2px'
            }
        ],
        '40': [
            '40px',
            {
                lineHeight: '48px'
            }
        ],
        '56': [
            '56px',
            {
                lineHeight: '67.2px'
            }
        ],
        '41.6': [
            '41.6px',
            {
                lineHeight: '47.84px',
                letterSpacing: '0.416px'
            }
        ],
        '26.4': [
            '26.4px',
            {
                lineHeight: '25.08px'
            }
        ],
        '15.36': [
            '15.36px',
            {
                lineHeight: '23.808px',
                letterSpacing: '0.1536px'
            }
        ],
        '14.72': [
            '14.72px',
            {
                lineHeight: '26.496px'
            }
        ],
        '14.08': [
            '14.08px',
            {
                lineHeight: '16.896px',
                letterSpacing: '0.1408px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ],
        '9.92': [
            '9.92px',
            {
                lineHeight: '15.872px',
                letterSpacing: '1.7856px'
            }
        ]
    },
    spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '16': '64px',
        '18': '72px'
    },
    borderRadius: {
        md: '6px',
        lg: '12px',
        xl20: '20px',
        xl: '23px',
        full50: '50px',
        full64: '64px',
        full99: '99px',
        full: '999px',
      },
    boxShadow: {
        xs: 'rgb(17, 17, 17) 2px 2px 0px 0px',
        sm: 'rgb(17, 17, 17) 4px 4px 0px 0px',
        md: 'rgb(17, 17, 17) 2px 2px 0px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.06) 0px 8px 18px 0px'
    },
    transitionDuration: {
        '200': '0.2s',
        '220': '0.22s',
        '280': '0.28s',
        '300': '0.3s',
        '350': '0.35s',
        '400': '0.4s',
        '450': '0.45s',
        '500': '0.5s',
        '550': '0.55s',
        '620': '0.62s',
        '650': '0.65s'
    },
    transitionTimingFunction: {
        custom: 'cubic-bezier(0.22, 0.61, 0.36, 1)'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
