// React Theme — extracted from https://sr3da.ru/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
    '20': string;
    '89.6': string;
    '51.2': string;
    '25.6': string;
    '21.6': string;
    '19.2': string;
    '18.88': string;
    '17.28': string;
    '16.32': string;
    '15.52': string;
    '15.2': string;
 *   };
 *   space: {
    '8': string;
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '22': string;
    '32': string;
    '40': string;
    '50': string;
    '72': string;
    '174': string;
 *   };
 *   radii: {
    lg: string;
    r19: string;
    xl: string;
    r32: string;
    r50: string;
    full: string;
 *   };
 *   shadows: {
    none: string;
    lg: string;
    xl: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#4cf2c5",
    "secondary": "#4d8dff",
    "accent": "#ff7a59",
    "background": "#040b14",
    "foreground": "#f4f7fb",
    "neutral50": "#000000",
    "neutral100": "#041018"
  },
  "fonts": {
    "body": "'Manrope', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "20": "20px",
    "89.6": "89.6px",
    "51.2": "51.2px",
    "25.6": "25.6px",
    "21.6": "21.6px",
    "19.2": "19.2px",
    "18.88": "18.88px",
    "17.28": "17.28px",
    "16.32": "16.32px",
    "15.52": "15.52px",
    "15.2": "15.2px"
  },
  "space": {
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "32": "32px",
    "40": "40px",
    "50": "50px",
    "72": "72px",
    "174": "174px"
  },
  "radii": {
    "lg": "16px",
    "r19": "19px",
    "xl": "24px",
    "r32": "32px",
    "r50": "50px",
    "full": "999px"
  },
  "shadows": {
    "none": "rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset",
    "lg": "rgba(76, 242, 197, 0.35) 0px 0px 30px 0px",
    "xl": "rgba(3, 8, 18, 0.42) 0px 24px 60px 0px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#4cf2c5",
      "light": "hsl(164, 86%, 77%)",
      "dark": "hsl(164, 86%, 47%)"
    },
    "secondary": {
      "main": "#4d8dff",
      "light": "hsl(218, 100%, 80%)",
      "dark": "hsl(218, 100%, 50%)"
    },
    "background": {
      "default": "#040b14",
      "paper": "#4d8dff"
    },
    "text": {
      "primary": "#f4f7fb",
      "secondary": "#9eb4cf"
    }
  },
  "typography": {
    "fontFamily": "'Manrope', sans-serif",
    "h1": {
      "fontSize": "51.2px",
      "fontWeight": "700",
      "lineHeight": "52.224px"
    },
    "h2": {
      "fontSize": "25.6px",
      "fontWeight": "700",
      "lineHeight": "normal"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "700",
      "lineHeight": "normal"
    },
    "body1": {
      "fontSize": "19.2px",
      "fontWeight": "700",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 16
  },
  "shadows": [
    "rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset",
    "rgba(76, 242, 197, 0.12) 0px 0px 0px 1px, rgba(77, 141, 255, 0.24) 0px 0px 26px 0px",
    "rgba(76, 242, 197, 0.35) 0px 0px 30px 0px",
    "rgba(77, 141, 255, 0.35) 0px 0px 40px 0px",
    "rgba(76, 242, 197, 0.26) 0px 12px 32px 0px"
  ]
};

export default theme;
