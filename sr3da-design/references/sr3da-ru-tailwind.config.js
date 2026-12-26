/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(164, 86%, 97%)',
            '100': 'hsl(164, 86%, 94%)',
            '200': 'hsl(164, 86%, 86%)',
            '300': 'hsl(164, 86%, 76%)',
            '400': 'hsl(164, 86%, 64%)',
            '500': 'hsl(164, 86%, 50%)',
            '600': 'hsl(164, 86%, 40%)',
            '700': 'hsl(164, 86%, 32%)',
            '800': 'hsl(164, 86%, 24%)',
            '900': 'hsl(164, 86%, 16%)',
            '950': 'hsl(164, 86%, 10%)',
            DEFAULT: '#4cf2c5'
        },
        secondary: {
            '50': 'hsl(218, 100%, 97%)',
            '100': 'hsl(218, 100%, 94%)',
            '200': 'hsl(218, 100%, 86%)',
            '300': 'hsl(218, 100%, 76%)',
            '400': 'hsl(218, 100%, 64%)',
            '500': 'hsl(218, 100%, 50%)',
            '600': 'hsl(218, 100%, 40%)',
            '700': 'hsl(218, 100%, 32%)',
            '800': 'hsl(218, 100%, 24%)',
            '900': 'hsl(218, 100%, 16%)',
            '950': 'hsl(218, 100%, 10%)',
            DEFAULT: '#4d8dff'
        },
        accent: {
            '50': 'hsl(12, 100%, 97%)',
            '100': 'hsl(12, 100%, 94%)',
            '200': 'hsl(12, 100%, 86%)',
            '300': 'hsl(12, 100%, 76%)',
            '400': 'hsl(12, 100%, 64%)',
            '500': 'hsl(12, 100%, 50%)',
            '600': 'hsl(12, 100%, 40%)',
            '700': 'hsl(12, 100%, 32%)',
            '800': 'hsl(12, 100%, 24%)',
            '900': 'hsl(12, 100%, 16%)',
            '950': 'hsl(12, 100%, 10%)',
            DEFAULT: '#ff7a59'
        },
        'neutral-50': '#000000',
        'neutral-100': '#041018',
        background: '#040b14',
        foreground: '#f4f7fb'
    },
    fontFamily: {
        sans: [
            'Manrope',
            'sans-serif'
        ],
        heading: [
            'Space Grotesk',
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
        '20': [
            '20px',
            {
                lineHeight: 'normal'
            }
        ],
        '89.6': [
            '89.6px',
            {
                lineHeight: '85.12px',
                letterSpacing: '-3.584px'
            }
        ],
        '51.2': [
            '51.2px',
            {
                lineHeight: '52.224px',
                letterSpacing: '-2.048px'
            }
        ],
        '25.6': [
            '25.6px',
            {
                lineHeight: 'normal'
            }
        ],
        '21.6': [
            '21.6px',
            {
                lineHeight: 'normal',
                letterSpacing: '1.728px'
            }
        ],
        '19.2': [
            '19.2px',
            {
                lineHeight: 'normal'
            }
        ],
        '18.88': [
            '18.88px',
            {
                lineHeight: '31.152px'
            }
        ],
        '17.28': [
            '17.28px',
            {
                lineHeight: '30.24px'
            }
        ],
        '16.32': [
            '16.32px',
            {
                lineHeight: '29.376px'
            }
        ],
        '15.52': [
            '15.52px',
            {
                lineHeight: '25.608px'
            }
        ],
        '15.2': [
            '15.2px',
            {
                lineHeight: 'normal'
            }
        ],
        '15.04': [
            '15.04px',
            {
                lineHeight: '23.312px'
            }
        ],
        '14.08': [
            '14.08px',
            {
                lineHeight: 'normal'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: '14px'
            }
        ]
    },
    spacing: {
        '4': '8px',
        '5': '10px',
        '6': '12px',
        '7': '14px',
        '8': '16px',
        '9': '18px',
        '10': '20px',
        '11': '22px',
        '16': '32px',
        '20': '40px',
        '25': '50px',
        '36': '72px',
        '87': '174px'
    },
    borderRadius: {
        lg: '16px',
        r19: '19px',
        xl: '24px',
        r32: '32px',
        r50: '50px',
        full: '999px'
    },
    boxShadow: {
        xs: 'rgba(76, 242, 197, 0.12) 0px 0px 0px 1px, rgba(77, 141, 255, 0.24) 0px 0px 26px 0px',
        sm: 'rgba(76, 242, 197, 0.26) 0px 12px 32px 0px',
        md: 'rgba(3, 8, 18, 0.42) 0px 24px 60px 0px'
    },
    transitionDuration: {
        '180': '0.18s',
        '220': '0.22s',
        '240': '0.24s',
        '320': '0.32s',
        '700': '0.7s'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '704px'
    }
},
  },
};
