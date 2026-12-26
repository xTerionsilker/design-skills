// React Theme — extracted from https://www.movavika.ru/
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
    neutral200: string;
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '0': string;
    '10': string;
    '16': string;
    '19': string;
    '53.3333': string;
    '24.6667': string;
    '20.6667': string;
    '16.6667': string;
    '13.3333': string;
    '12.6667': string;
    '11.3333': string;
 *   };
 *   space: {
    '5': string;
    '8': string;
    '11': string;
    '15': string;
    '16': string;
    '18': string;
    '21': string;
    '24': string;
    '32': string;
    '43': string;
    '53': string;
    '80': string;
    '91': string;
    '171': string;
    '187': string;
    '280': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {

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
    "primary": "#0034f5",
    "secondary": "#75fb6d",
    "accent": "#2373f2",
    "background": "#ffffff",
    "foreground": "#232323",
    "neutral50": "#1a1a1a",
    "neutral100": "#232323",
    "neutral200": "#ffffff",
    "neutral300": "#f3f3f3",
    "neutral400": "#000000",
    "neutral500": "#a8a8a8",
    "neutral600": "#cfcfcf",
    "neutral700": "#767676",
    "neutral800": "#4f4f4f"
  },
  "fonts": {
    "body": "'Aeroport', sans-serif"
  },
  "fontSizes": {
    "0": "0px",
    "10": "10px",
    "16": "16px",
    "19": "19px",
    "53.3333": "53.3333px",
    "24.6667": "24.6667px",
    "20.6667": "20.6667px",
    "16.6667": "16.6667px",
    "13.3333": "13.3333px",
    "12.6667": "12.6667px",
    "11.3333": "11.3333px"
  },
  "space": {
    "5": "5px",
    "8": "8px",
    "11": "11px",
    "15": "15px",
    "16": "16px",
    "18": "18px",
    "21": "21px",
    "24": "24px",
    "32": "32px",
    "43": "43px",
    "53": "53px",
    "80": "80px",
    "91": "91px",
    "171": "171px",
    "187": "187px",
    "280": "280px"
  },
  "radii": {
    "sm": "3px",
    "md": "7px",
    "r11": "11px",
    "lg": "16px",
    "xl": "21px",
    "r32": "32px",
    "r37": "37px",
    "r50": "50px",
    "full": "60px"
  },
  "shadows": {},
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
      "main": "#0034f5",
      "light": "hsl(227, 100%, 63%)",
      "dark": "hsl(227, 100%, 33%)"
    },
    "secondary": {
      "main": "#75fb6d",
      "light": "hsl(117, 95%, 86%)",
      "dark": "hsl(117, 95%, 56%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#2373f2"
    },
    "text": {
      "primary": "#232323",
      "secondary": "#f3f3f3"
    }
  },
  "typography": {
    "fontFamily": "'Aeroport', sans-serif",
    "h1": {
      "fontSize": "53.3333px",
      "fontWeight": "700",
      "lineHeight": "64px"
    },
    "h2": {
      "fontSize": "24.6667px",
      "fontWeight": "700",
      "lineHeight": "30.8333px"
    },
    "h3": {
      "fontSize": "20.6667px",
      "fontWeight": "700",
      "lineHeight": "26.8667px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 7
  },
  "shadows": []
};

export default theme;
