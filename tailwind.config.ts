import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        // Shadcn defaults (for backward compatibility during migration)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        // Stitch Design System Colors
        "on-tertiary-fixed-variant": "#005236",
        "inverse-primary": "#842bd2",
        "on-tertiary-fixed": "#002113",
        "on-surface-variant": "#cfc2d6",
        "outline": "#988d9f",
        "outline-variant": "#4d4354",
        "error-container": "#93000a",
        "on-secondary-container": "#e6ecff",
        "on-primary-fixed-variant": "#6900b3",
        "inverse-surface": "#e5e2e1",
        "primary-container": "#b76dff",
        "on-primary-fixed": "#2c0051",
        "surface-container-high": "#2a2a2a",
        "surface-container": "#20201f",
        "secondary-container": "#0566d9",
        "secondary-fixed": "#d8e2ff",
        "surface-container-low": "#1b1b1b",
        "tertiary-container": "#00a572",
        "primary-fixed-dim": "#ddb7ff",
        "on-tertiary": "#003824",
        "surface-tint": "#ddb7ff",
        "tertiary": "#4edea3",
        "secondary-fixed-dim": "#adc6ff",
        "on-primary-container": "#400071",
        "surface-bright": "#393939",
        "surface-container-lowest": "#0e0e0e",
        "surface-variant": "#353535",
        "surface-container-highest": "#353535",
        "on-surface": "#e5e2e1",
        "on-tertiary-container": "#00311f",
        "on-secondary-fixed": "#001a42",
        "on-secondary": "#002e6a",
        "on-error-container": "#ffdad6",
        "secondary": "#adc6ff",
        "surface-dim": "#131313",
        "background": "#131313",
        "on-background": "#e5e2e1",
        "inverse-on-surface": "#313030",
        "primary-fixed": "#f0dbff",
        "tertiary-fixed": "#6ffbbe",
        "primary": "#ddb7ff",
        "error": "#ffb4ab",
        "on-secondary-fixed-variant": "#004395",
        "surface": "#131313",
        "on-error": "#690005",
        "tertiary-fixed-dim": "#4edea3",
        "on-primary": "#490080"
      },
      spacing: {
        "xl": "40px",
        "container-max": "1200px",
        "sm": "8px",
        "gutter": "20px",
        "base": "4px",
        "xs": "4px",
        "lg": "24px",
        "md": "16px"
      },
      fontFamily: {
        "body-md": ["Inter", "sans-serif"],
        "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
        "headline-xl": ["Plus Jakarta Sans", "sans-serif"],
        "headline-md": ["Plus Jakarta Sans", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "label-sm": ["Inter", "sans-serif"],
        "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
        "label-md": ["Inter", "sans-serif"]
      },
      fontSize: {
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "headline-lg-mobile": ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-xl": ["40px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "1", fontWeight: "500" }],
        "headline-lg": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label-md": ["14px", { lineHeight: "1", letterSpacing: "0.01em", fontWeight: "600" }]
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
