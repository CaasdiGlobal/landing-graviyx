/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/homepage-ui.html"
  ],
  theme: {
    extend: {
      colors: {
        "secondary-fixed-dim": "#b7c8e1",
        "primary-container": "#0066ff",
        "background": "#f7f9fb",
        "primary": "#0050cb",
        "error": "#ba1a1a",
        "surface": "#f7f9fb",
        "on-error": "#ffffff",
        "secondary-fixed": "#d3e4fe",
        "outline-variant": "#c2c6d8",
        "on-tertiary-fixed": "#002113",
        "on-surface-variant": "#424656",
        "surface-container-low": "#f2f4f6",
        "outline": "#727687",
        "on-primary-fixed": "#001849",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed-variant": "#005236",
        "tertiary-container": "#008259",
        "surface-container-highest": "#e0e3e5",
        "on-primary-container": "#f8f7ff",
        "on-tertiary": "#ffffff",
        "surface-dim": "#d8dadc",
        "on-tertiary-container": "#e1ffec",
        "surface-variant": "#e0e3e5",
        "tertiary-fixed": "#6ffbbe",
        "on-background": "#191c1e",
        "tertiary": "#006645",
        "surface-container": "#eceef0",
        "inverse-surface": "#2d3133",
        "inverse-primary": "#b3c5ff",
        "primary-fixed": "#dae1ff",
        "primary-fixed-dim": "#b3c5ff",
        "on-secondary-fixed-variant": "#38485d",
        "secondary-container": "#d0e1fb",
        "on-primary-fixed-variant": "#003fa4",
        "error-container": "#ffdad6",
        "surface-bright": "#f7f9fb",
        "secondary": "#505f76",
        "on-secondary-container": "#54647a",
        "inverse-on-surface": "#eff1f3",
        "on-primary": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "on-error-container": "#93000a",
        "surface-container-high": "#e6e8ea",
        "tertiary-fixed-dim": "#4edea3",
        "surface-tint": "#0054d6",
        "on-secondary-fixed": "#0b1c30",
        "on-surface": "#191c1e"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "1.5rem",
        full: "9999px"
      },
      fontFamily: {
        headline: ["Inter"],
        display: ["Inter"],
        body: ["Inter"],
        label: ["Inter"]
      }
    }
  },
  plugins: [],
}
