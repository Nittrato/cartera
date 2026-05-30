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
				fondo: '#111018',
				card: '#16151F',
				border: '#1E1C2C',
				/* Colores de botones y textos */
				color: '#5A54FF',
				primario: '#FFFFFF',
				segundario: '#696873',
				/* Colores transparentes */
				trans: '#69687320',
				trans2: '#6F6C9440',
			},
			borderRadius: {
				rounded: '2rem',
				rounded2: '2.2rem',
			},
			height: { // Actualizado a 'alto' y 'alto2'
				alto: '4rem',
				alto2: '5rem',
			},
			width: { // Actualizado a 'alto' y 'alto2'
				ancho: '4rem',
				ancho2: '5rem',
			},
			// espacios de pantalla
			margin:{
				screen:"1.25rem"
			},
			padding:{
				screen:"1.25rem"
			},
			fontFamily: { // Establecemos GoogleSans como la fuente 'sans' por defecto
				sans: ['GoogleSans'],
				pixel:['Bus']
			},
			fontSize: {
				// es un titulo grande
				h1: '2.5rem',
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
