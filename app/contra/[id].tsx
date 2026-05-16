import { useState, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import {
	TickCircle,
	Edit,
	ArrowDown2,
	Copy,
	Trash,
} from 'iconsax-react-nativejs';
import { FadeSlideView } from '../../components/AnimatedElements';
import { contras } from '../../lib/data';
import HeroBar from '../../components/HeroBar';
import * as Clipboard from 'expo-clipboard';
import LongPressButton from '../../components/LongPressButton';

const googleIcon = require('../../assets/icons/google.png');
const facebookIcon = require('../../assets/icons/facebook.png');
const discordIcon = require('../../assets/icons/discord.png');
const spotifyIcon = require('../../assets/icons/spotify.png');
const twitchIcon = require('../../assets/icons/twitch.png');
const steamIcon = require('../../assets/icons/steam.png');
const mercadoIcon = require('../../assets/icons/mercado.png');
const curseforgeIcon = require('../../assets/icons/curseforge-dark.png');
const defenderIcon = require('../../assets/icons/defender.png');
const protonmailIcon = require('../../assets/icons/protonmail.png');
const wifiIcon = require('../../assets/icons/wifi.png');
const idcardIcon = require('../../assets/icons/id-card.png');

// enlaze de iconos con colores
const availableIcons = [
	{ icon: googleIcon, color: '#4285F4' },
	{ icon: facebookIcon, color: '#0866ff' },
	{ icon: discordIcon, color: '#5865F2' },
	{ icon: spotifyIcon, color: '#1ED760' },
	{ icon: twitchIcon, color: '#9146ff' },
	{ icon: steamIcon, color: '#009ee3' },
	{ icon: mercadoIcon, color: '#009ee3' },
	{ icon: curseforgeIcon, color: '#f16436' },
	{ icon: defenderIcon, color: '#143de0' },
	{ icon: protonmailIcon, color: '#6d4aff' },
	{ icon: wifiIcon, color: '#38B9FF' },
	{ icon: idcardIcon, color: '#424A60' },
];

export default function ContraPage() {
	// parametros para poder usar conta.id
	const { id } = useLocalSearchParams<{ id: string }>();
	const contra = contras.find(contra => contra.id === id);

	// cambiar parametros con editar
	const [isEditing, setIsEditing] = useState(false);
	const [showCopied, setShowCopied] = useState(false);
	const [nombre, setNombre] = useState(contra?.name || '');
	const [email, setEmail] = useState(contra?.email || '');
	const [password, setPassword] = useState(contra?.password || '');
	const [selectedItem, setSelectedItem] = useState({
		icon: contra?.Icon || require("../../assets/icons/default.png"),
		color: contra?.color || "#5865F2"
	});


	// menu desplegable de icon
	const [isIconOpen, setIsIconOpen] = useState(false);

	// menu desplegable de seleccionar categorias
	const [categoria, setCategoria] = useState(contra?.categoria || '');
	const [isCatOpen, setIsCatOpen] = useState(false);
	const categoriasUnicas = ['Personal', 'Trabajo', 'Entretenimiento'];

	// copiar texto
	const copyToClipboard = async (text: string) => {
		await Clipboard.setStringAsync(text);
		setShowCopied(true);
		// Ocultar el mensaje después de 2 segundos
		setTimeout(() => setShowCopied(false), 2000);
	};

	// componente principal de estado "Editar"
	useEffect(() => {
		if (!isEditing) {
			setIsCatOpen(false);
			setIsIconOpen(false);
		}
	}, [isEditing]);

	const handleToggleEdit = () => {
		if (isEditing && contra) {
			contra.name = nombre;
			contra.email = email;
			contra.password = password;
			contra.categoria = categoria;
			contra.Icon = selectedItem.icon;
			contra.color = selectedItem.color;
		}
		setIsEditing(!isEditing);
	};

	const handleDelete = () => {
		const index = contras.findIndex(c => c.id === id);
		if (index !== -1) {
			contras.splice(index, 1);
			router.back();
		}
	};

	if (!contra) return null;



	return (
		<View className="flex-1 bg-fondo">
			{/* Hero Section */}
			<HeroBar
				title={nombre}
				rightIcon={
					isEditing ? (
						<TickCircle color="white" size={24} />
					) : (
						<Edit color="white" size={20} />
					)
				}
				onRightPress={handleToggleEdit}
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 20 }}
				className="flex-1">
				{/* icon */}
				<View className="flex h-60 justify-center items-center">
					<TouchableOpacity
						onPress={() => isEditing && setIsIconOpen(!isIconOpen)}
						activeOpacity={isEditing ? 0.7 : 1}
						style={{
							backgroundColor: `${selectedItem.color}30`,
							shadowColor: selectedItem.color,
							shadowOpacity: 0.3,
							shadowRadius: 70,

							elevation: 50,
						}}
						className="flex h-[7rem] w-[7rem] rounded-[3rem] items-center justify-center"
					>
						<Image
							source={selectedItem.icon}
							style={{ width: 40, height: 40 }}
							resizeMode="contain"
						/>
					</TouchableOpacity>
				</View>

				{/* Menu desplegable de iconos */}
				{isIconOpen && (
					<FadeSlideView>
						<View className="flex-row flex-wrap mx-5 p-5 justify-between gap-y-5 rounded-rounded2 bg-card border border-border">
							{availableIcons.map((item, index) => (
								<TouchableOpacity
									key={index}
									onPress={() => {
										setSelectedItem(item);
										setIsIconOpen(false);
									}}
									className="h-[5.4rem] w-[5.4rem] rounded-rounded2 bg-trans border border-trans items-center justify-center"
								>
									<Image source={item.icon} style={{ width: 28, height: 28 }} resizeMode="contain" />
								</TouchableOpacity>
							))}
						</View>
					</FadeSlideView>

				)}

				{/* Formulario */}
				<FadeSlideView>
					<View className="flex mx-5 mt-16 gap-6">

						{/* Categoria */}

						<TouchableOpacity
							onPress={() => isEditing && setIsCatOpen(!isCatOpen)}
							activeOpacity={isEditing ? 0.7 : 1}
							className="bg-card rounded-rounded2 h-[5.5rem] px-5 border border-border flex-row items-center justify-between"
						>
							<Texto className="mx-2 flex-1 text-primario text-h3">
								{categoria}
							</Texto>
							{isEditing && (
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<ArrowDown2 color="white" size={16} />
								</View>
							)}
						</TouchableOpacity>

						{/* Menu desplegable de categoria */}
						{isCatOpen && (
							<FadeSlideView>
								<View className=" rounded-rounded2 bg-card border border-border overflow-hidden">
									{categoriasUnicas.map((item, index) => (
										<TouchableOpacity
											key={index}
											onPress={() => {
												setCategoria(item);
												setIsCatOpen(false);
											}}
											className=" p-8"
										>
											<Texto className=" text-primario text-h3">{item}</Texto>
										</TouchableOpacity>
									))}
								</View>
							</FadeSlideView>

						)}

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={nombre}
								onChangeText={setNombre}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(nombre)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={email}
								onChangeText={setEmail}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(email)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={password}
								onChangeText={setPassword}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(password)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						{/* boton de eliminar */}
						{isEditing && (
							<LongPressButton
								onComplete={handleDelete}
								duration={3000}
								className="bg-red-500/10 border border-red-500/20 h-[5.5rem] rounded-rounded2 flex-row items-center justify-center gap-3"
							>
								<Trash color="#ef4444" size={20} />
								<Texto className="text-red-500 text-h3">Mantén para eliminar</Texto>
							</LongPressButton>
						)}

					</View>
				</FadeSlideView>
			</ScrollView>

			{/* Mensaje de confirmación en la parte inferior */}
			{showCopied && (
				<View className="absolute bottom-12 self-center bg-card px-8 py-4 border border-border rounded-rounded">
					<Texto className="text-white text-h4">Copiado</Texto>
				</View>
			)}
		</View>
	);
}
