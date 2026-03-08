/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./App.{js,jsx,ts,tsx}',
		'./components/**/*.{js,jsx,ts,tsx}',
		'./app/**/*.{js,jsx,ts,tsx}',
		'./screens/**/*.{js,jsx,ts,tsx}',
	],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				/* Colores de fondo */
				fondo: '#17141F',
				card: '#201d28',
				border: '#292630',
				/* Colores de botones y textos */
				color: '#7154FF',
				primario: '#FFFFFF',
				segundario: '#8f8e93',
				/* Colores transparentes */
				trans: '#ffffff10',
				trans2: '#ffffff30',
			},
			borderRadius: {
				rounded: '2rem',
				rounded2: '2.2rem',
			},
			height: {
				boton: '4rem',
				boton2: '5rem',
			},
			width: {
				boton: '4rem',
			},
			fontFamily: {
				sans: ['GoogleSans'],
				doto: ['Doto'],
			},
			fontSize: {
				// es un titulo grande
				h1: '3rem',
				// es un titulo mediano
				h2: '1.8rem',
				// es un subtitulo
				h3: '1.2rem',
				// es un texto normal
				h4: '1rem',
				// es un texto pequeño
				base: '0.8rem',
			},
		},
	},
	plugins: [],
};
