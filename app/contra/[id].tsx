import { useState, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import {
	TickCircle,
	Edit,
	ArrowDown2,
	Copy,
} from 'iconsax-react-nativejs';
import { FadeSlideView } from '../../components/AnimatedElements';
import { contras } from '../../lib/data';
import HeroBar from '../../components/HeroBar';
import * as Clipboard from 'expo-clipboard';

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
		}
	}, [isEditing]);

	if (!contra) return null;



	return (
		<View className="flex-1 bg-fondo">
			{/* Hero Section */}
			<HeroBar
				title={contra.name}
				rightIcon={
					isEditing ? (
						<TickCircle color="white" size={24} />
					) : (
						<Edit color="white" size={20} />
					)
				}
				onRightPress={() => setIsEditing(!isEditing)}
			/>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 100 }}
				className="flex-1">
				{/* icon */}
				<View className="flex h-60 justify-center items-center">
					<TouchableOpacity
						onPress={() => router.back()}
						style={{
							backgroundColor: `${contra.color}30`,
							shadowColor: contra.color,
							shadowOpacity: 0.3,
							shadowRadius: 70,

							elevation: 50,
						}}
						className="flex h-[7rem] w-[7rem] rounded-[3rem] items-center justify-center"
					>
						<Image
							source={contra.Icon}
							style={{ width: 40, height: 40 }}
							resizeMode="contain"
						/>
					</TouchableOpacity>
				</View>

				{/* Inputs */}
				<FadeSlideView>
					<View className="flex mx-5 mt-16 gap-6">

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
