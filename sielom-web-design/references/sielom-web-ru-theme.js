// React Theme — extracted from https://sielom-web.ru/
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '16': string;
    '32': string;
    '40': string;
    '56': string;
    '41.6': string;
    '26.4': string;
    '15.36': string;
    '14.72': string;
    '14.08': string;
    '13.3333': string;
    '9.92': string;
 *   };
 *   space: {
    '4': string;
    '8': string;
    '12': string;
    '16': string;
    '24': string;
    '28': string;
    '32': string;
    '36': string;
    '40': string;
    '64': string;
    '72': string;
 *   };
 *   radii: {
    md: string;
    lg: string;
    xl20: string;
    xl: string;
    full50: string;
    full64: string;
    full99: string;
    full: string;
 *   };
 *   shadows: {
    none: string;
    xs: string;
    sm: string;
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
    "primary": "#2c68f0",
    "background": "#ffffff",
    "foreground": "#111111",
    "neutral50": "#111111",
    "neutral100": "#ffffff",
    "neutral200": "#000000",
    "neutral300": "#444444"
  },
  "fonts": {
    "body": "'Montserrat', sans-serif"
  },
  "fontSizes": {
    "16": "16px",
    "32": "32px",
    "40": "40px",
    "56": "56px",
    "41.6": "41.6px",
    "26.4": "26.4px",
    "15.36": "15.36px",
    "14.72": "14.72px",
    "14.08": "14.08px",
    "13.3333": "13.3333px",
    "9.92": "9.92px"
  },
  "space": {
    "4": "4px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "24": "24px",
    "28": "28px",
    "32": "32px",
    "36": "36px",
    "40": "40px",
    "64": "64px",
    "72": "72px"
  },
  "radii": {
    "md": "6px",
    "lg": "12px",
    "xl20": "20px",
    "xl": "23px",
    "full50": "50px",
    "full64": "64px",
    "full99": "99px",
    "full": "999px"
  },
  "shadows": {
    "none": "rgb(255, 255, 255) 0px 0px 0px 4px, rgb(17, 17, 17) 0px 0px 0px 6px",
    "xs": "rgb(17, 17, 17) 2px 2px 0px 0px",
    "sm": "rgb(17, 17, 17) 4.35194px 4.70388px 0px 0px",
    "lg": "rgb(17, 17, 17) 2px 2px 0px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.06) 0px 8px 18px 0px",
    "xl": "rgba(0, 0, 0, 0.04) 0px 18px 44px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.04) 0px 0px 0px 1px inset"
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
      "main": "#2c68f0",
      "light": "hsl(222, 87%, 71%)",
      "dark": "hsl(222, 87%, 41%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#111111"
    },
    "text": {
      "primary": "#111111",
      "secondary": "#444444"
    }
  },
  "typography": {
    "fontFamily": "'Montserrat', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "700",
      "lineHeight": "35.2px"
    },
    "h2": {
      "fontSize": "26.4px",
      "fontWeight": "700",
      "lineHeight": "25.08px"
    },
    "body1": {
      "fontSize": "16px",
      "fontWeight": "400",
      "lineHeight": "normal"
    }
  },
  "shape": {
    "borderRadius": 6
  },
  "shadows": [
    "rgb(255, 255, 255) 0px 0px 0px 4px, rgb(17, 17, 17) 0px 0px 0px 6px",
    "rgb(17, 17, 17) 2px 2px 0px 0px",
    "rgb(17, 17, 17) 3px 4px 0px 0px",
    "rgb(17, 17, 17) 4px 4px 0px 0px",
    "rgb(17, 17, 17) 4.00268px 4.00536px 0px 0px"
  ]
};

export default theme;
