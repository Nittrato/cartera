// contra icons
const googleIcon = require('../assets/icons/google.png');
const facebookIcon = require('../assets/icons/facebook.png');
const discordIcon = require('../assets/icons/discord.png');
const spotifyIcon = require('../assets/icons/spotify.png');
const twitchIcon = require('../assets/icons/twitch.png');
const steamIcon = require('../assets/icons/steam.png');
const mercadoIcon = require('../assets/icons/mercado.png');
const curseforgeIcon = require('../assets/icons/curseforge-dark.png');
const defenderIcon = require('../assets/icons/defender.png');
const protonmailIcon = require('../assets/icons/protonmail.png');
const wifiIcon = require('../assets/icons/wifi.png');
const idcardIcon = require('../assets/icons/id-card.png');

// tarjer icons
const masterIcon = require('../assets/icons/mastercard.png');
const visaIcon = require('../assets/icons/visa.png');

export type CardColors = string[];

export interface Tarjeta {
	id: string;
	name: string;
	Icon: any;
	colors: CardColors;
	banco: string;
	titular: string;
	numero: string;
	fecha: string;
	cvv: string;
	favorito: boolean;
}

export const perfil = {
	nombre: 'Carlos',
	dni:"34234234",
};

export const contras = [
	{
		id: '1',
		name: 'Google',
		Icon: googleIcon,
		color: '#4285F4',
		categoria: 'Personal',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '2',
		name: 'Facebook',
		Icon: facebookIcon,
		color: '#0866ff',
		categoria: 'Personal',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '3',
		name: 'Discord',
		Icon: discordIcon,
		color: '#5865F2',
		categoria: 'Trabajo',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '4',
		name: 'Spotify',
		Icon: spotifyIcon,
		color: '#1ED760',
		categoria: 'Entretenimiento',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '5',
		name: 'Twitch',
		Icon: twitchIcon,
		color: '#9146ff',
		categoria: 'Entretenimiento',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '6',
		name: 'Steam',
		Icon: steamIcon,
		color: '#009ee3',
		categoria: 'Entretenimiento',
		email: 'niko_nitratu',
		password: 'password123',
	},
	{
		id: '7',
		name: 'ProtonMail',
		Icon: protonmailIcon,
		color: '#6d4aff',
		categoria: 'Trabajo',
		email: 'alejandro@protonmail.com',
		password: 'password123',
	},
	{
		id: '8',
		name: 'Mercado Pago',
		Icon: mercadoIcon,
		color: '#009ee3',
		categoria: 'Trabajo',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '9',
		name: 'CurseForge',
		Icon: curseforgeIcon,
		color: '#f16436',
		categoria: 'Trabajo',
		email: 'carlossfloresmauel@gmail.com',
		password: 'password123',
	},
	{
		id: '10',
		name: 'Microsoft Defender',
		Icon: defenderIcon,
		color: '#143de0',
		categoria: 'Personal',
		email: 'admin@system.com',
		password: 'password123',
	},
	{
		id: '11',
		name: 'WiFi Casa',
		Icon: wifiIcon,
		color: '#38B9FF',
		categoria: 'Personal',
		email: 'Red_5G_Home',
		password: 'password123',
	},
	{
		id: '12',
		name: 'DNI Digital',
		Icon: idcardIcon,
		color: '#424A60',
		categoria: 'Personal',
		email: '20-45678901-2',
		password: 'password123',
	},
];

export const tarjetas: Tarjeta[] = [
	{
		id: '1',
		name: 'Brubank',
		Icon: visaIcon,
		colors: ['#5065F2', '#2f3cae'],
		banco:"visa",
		titular:"CARLOS FLORES MANUEL HUARANGA",
		numero: '1243 3456 7885 3456',
		fecha: '12/24',
		cvv:"123",
		favorito: false,
	},
	{
		id: '2',
		name: 'Credito',
		Icon: masterIcon,
		colors: ['#1Ea760', '#107a43'],
		banco:"visa",
		titular:"Carlos flores manuel",
		numero: '3359 8955 6567 3456',
		fecha: '12/24',
		cvv:"123",
		favorito: false,
	},
	{
		id: '3',
		name: 'Naranja x',
		Icon: masterIcon,
		colors: ['#f16436', '#bd421b'],
		banco:"visa",
		titular:"Carlos flores manuel",
		numero: '1243 3456 7885 5633',
		fecha: '12/24',
		cvv:"123",
		favorito: false,
	},

	{
		id: '4',
		name: 'Mercado pago',
		Icon: masterIcon,
		colors: ['#227fff', '#1254b3'],
		banco:"visa",
		titular:"Carlos flores manuel",
		numero: '1243 3456 7885 5633',
		fecha: '12/24',
		cvv:"123",
		favorito: false,
	},
	{
		id: '5',
		name: 'Trabajo',
		Icon: visaIcon,
		colors: ['#444444', '#202020'],
		banco:"visa",
		titular:"Carlos flores manuel",
		numero: '1243 3456 7885 5633',
		fecha: '12/24',
		cvv:"123",
		favorito: false,
	},


];

export const documentos = [
	{
		id: '1',
		name: 'DNIsss',
		categoria:"Personal",
		importante:true,
	},
	{
		id: '2',
		name: 'pasaporte',
		categoria:"Personal",
		importante:false,
	},
	{
		id: '3',
		name: 'Factura',
		categoria:"Trabajo",
		importante:false,
	},
	{
		id: '4',
		name: 'Certificado',
		categoria:"Trabajo",
		importante:true,
	},
	{
		id: '5',
		name: 'pasaporte',
		categoria:"Personal",
		importante:false,
	},
	

]