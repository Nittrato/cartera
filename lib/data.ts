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
	nombre: '',
	dni:"",
};

export const contras = [
	
];

export const tarjetas: Tarjeta[] = [
	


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