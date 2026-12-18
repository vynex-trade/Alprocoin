import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				alprocoin: {
					navy: "#013952",
					"navy-light": "#024767",
					"navy-dark": "#00283E",
					orange: "#FE7E02",
					"orange-light": "#FF9A32",
					"orange-dark": "#DD6800",
					gold: "#FDBA45",
					cream: "#FFF7ED"
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				pulse: {
					"50": "#FFF7ED",
					"100": "#FFEDD5",
					"200": "#FED7AA",
					"300": "#FDBA74",
					"400": "#FB923C",
					"500": "#FE7E02",
					"600": "#E96F00",
					"700": "#C85C00",
					"800": "#9A4700",
					"900": "#713500",
					"950": "#3D1C00",
				},
				cyan: {
					"50": "#FFF7ED",
					"100": "#FFEDD5",
					"200": "#FED7AA",
					"300": "#FDBA74",
					"400": "#FB923C",
					"500": "#FE7E02",
					"600": "#E96F00",
					"700": "#C85C00",
					"800": "#9A4700",
					"900": "#713500",
					"950": "#013952",
				},
				sky: {
					"50": "#EFF8FA",
					"100": "#D9EEF4",
					"200": "#B3DCE8",
					"300": "#80C2D5",
					"400": "#4BA2BE",
					"500": "#287F9B",
					"600": "#24697F",
					"700": "#013952",
					"800": "#002F48",
					"900": "#00283E",
					"950": "#001B2A",
				},
				blue: {
					"50": "#EFF8FA",
					"100": "#D9EEF4",
					"200": "#B3DCE8",
					"300": "#80C2D5",
					"400": "#4BA2BE",
					"500": "#287F9B",
					"600": "#013952",
					"700": "#013952",
					"800": "#002F48",
					"900": "#00283E",
					"950": "#001B2A",
				},
				indigo: {
					"50": "#FFF7ED",
					"100": "#FFEDD5",
					"200": "#FED7AA",
					"300": "#FDBA74",
					"400": "#FB923C",
					"500": "#FE7E02",
					"600": "#E96F00",
					"700": "#013952",
					"800": "#002F48",
					"900": "#00283E",
					"950": "#001B2A",
				},
				violet: {
					"50": "#FFF7ED",
					"100": "#FFEDD5",
					"200": "#FED7AA",
					"300": "#FDBA74",
					"400": "#FB923C",
					"500": "#FE7E02",
					"600": "#E96F00",
					"700": "#013952",
					"800": "#002F48",
					"900": "#00283E",
					"950": "#001B2A",
				},
				purple: {
					"50": "#FFF7ED",
					"100": "#FFEDD5",
					"200": "#FED7AA",
					"300": "#FDBA74",
					"400": "#FB923C",
					"500": "#FE7E02",
					"600": "#E96F00",
					"700": "#013952",
					"800": "#002F48",
					"900": "#00283E",
					"950": "#001B2A",
				},
				dark: {
					"900": "#121212", // Almost black
					"800": "#1e1e1e",
					"700": "#2d2d2d",
					"600": "#3d3d3d",
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in-right': {
					'0%': { opacity: '0', transform: 'translateX(-20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'fade-in-left': {
					'0%': { opacity: '0', transform: 'translateX(20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'pulse-slow': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.8' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.7s ease-out forwards',
				'fade-in-right': 'fade-in-right 0.7s ease-out forwards',
				'fade-in-left': 'fade-in-left 0.7s ease-out forwards',
				'pulse-slow': 'pulse-slow 3s infinite',
				'float': 'float 6s ease-in-out infinite'
			},
			backgroundImage: {
				'hero-gradient': 'linear-gradient(90deg, hsla(248, 100%, 83%, 1) 0%, hsla(251, 91%, 68%, 1) 100%)',
				'hero-gradient-2': 'linear-gradient(90deg, hsla(245, 100%, 77%, 1) 0%, hsla(248, 90%, 57%, 1) 100%)',
				'pulse-gradient': 'linear-gradient(180deg, rgba(111,121,254,0.8) 0%, rgba(111,121,254,0) 100%)',
			},
			fontFamily: {
				'sans': ['Inter', 'sans-serif'],
				'display': ['Brockmann', 'SF Pro Display', 'Inter', 'sans-serif'],
				'brockmann': ['Brockmann', 'serif'],
				'playfair': ['"Playfair Display"', 'serif'],
			},
			boxShadow: {
				'elegant': '0 4px 20px rgba(0, 0, 0, 0.08)',
				'elegant-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
