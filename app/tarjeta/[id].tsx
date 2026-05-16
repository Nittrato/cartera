import { router, useLocalSearchParams } from 'expo-router';
import { View, ScrollView, TouchableOpacity, Animated, StyleSheet, TextInput } from 'react-native';
import HeroBar from '../../components/HeroBar';
import {
	TickCircle,
	Refresh,
	Star1,
	Copy,
	ArrowDown2,
	Edit,
	Trash,
	ColorSwatch,
} from 'iconsax-react-nativejs';
import Texto from '../../components/Texto';
import { tarjetas, CardColors } from '../../lib/data';
import { FadeSlideView } from '../../components/AnimatedElements';
import TarjetaCard from '../../components/TarjetaCard';
import { useRef, useState, useEffect } from 'react';
import * as Clipboard from 'expo-clipboard';
import LongPressButton from '../../components/LongPressButton';

const masterIcon = require('../../assets/icons/mastercard.png');
const visaIcon = require('../../assets/icons/visa.png');

const availableColors: CardColors[] = [
	['#424A60', '#1A1E26'],
	['#5A54FF', '#2E2A8F'],
	['#f16436', '#bd421b'],
	['#1Ea760', '#107a43'],
	['#227fff', '#1254b3'],
];

export default function TarjetPage() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const tarjeta = tarjetas.find(tarjeta => tarjeta.id === id);

	// Estados de edición
	const [isEditing, setIsEditing] = useState(false);
	const [showCopied, setShowCopied] = useState(false);

	// Estados del formulario
	const [nombre, setNombre] = useState(tarjeta?.name || '');
	const [banco, setBanco] = useState(tarjeta?.banco || '');
	const [titular, setTitular] = useState(tarjeta?.titular || '');
	const [numero, setNumero] = useState(tarjeta?.numero || '');
	const [fecha, setFecha] = useState(tarjeta?.fecha || '');
	const [cvv, setCvv] = useState(tarjeta?.cvv || '');
	const [isFavorite, setIsFavorite] = useState(tarjeta?.favorito || false);
	const [isCatOpen, setIsCatOpen] = useState(false);

	const initialColorIndex = availableColors.findIndex(
		c => JSON.stringify(c) === JSON.stringify(tarjeta?.colors)
	);
	const [colorIndex, setColorIndex] = useState(initialColorIndex !== -1 ? initialColorIndex : 0);

	const [isFlipped, setIsFlipped] = useState(false);
	const flipAnimation = useRef(new Animated.Value(0)).current;

	const handleFlip = () => {
		Animated.spring(flipAnimation, {
			toValue: isFlipped ? 0 : 1,
			useNativeDriver: true,
			friction: 8,
			tension: 10,
		}).start();
		setIsFlipped(!isFlipped);
	};

	const handleFavorite = () => {
		const newFavorite = !isFavorite;
		setIsFavorite(newFavorite);
		if (tarjeta) {
			tarjeta.favorito = newFavorite;
		}
	};

	const handleToggleEdit = () => {
		if (isEditing && tarjeta) {
			// Guardar cambios
			tarjeta.name = nombre;
			tarjeta.banco = banco;
			tarjeta.titular = titular;
			tarjeta.numero = numero;
			tarjeta.fecha = fecha;
			tarjeta.cvv = cvv;
			tarjeta.colors = [...availableColors[colorIndex]];
			tarjeta.Icon = banco.toLowerCase() === 'visa' ? visaIcon :
				banco.toLowerCase() === 'mastercard' ? masterIcon :
					require('../../assets/icons/default.png');
		}
		setIsEditing(!isEditing);
	};

	const handleDelete = () => {
		const index = tarjetas.findIndex(t => t.id === id);
		if (index !== -1) {
			tarjetas.splice(index, 1);
			router.back();
		}
	};

	const copyToClipboard = async (text: string) => {
		await Clipboard.setStringAsync(text);
		setShowCopied(true);
		setTimeout(() => setShowCopied(false), 2000);
	};

	// Formateadores de texto (reutilizados de AddTarjeta)
	const handleFechaChange = (text: string) => {
		const cleaned = text.replace(/[^0-9]/g, '');
		let formatted = cleaned;
		if (cleaned.length > 2) {
			formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
		}
		setFecha(formatted);
	};

	const handleNumeroChange = (text: string) => {
		const cleaned = text.replace(/[^0-9]/g, '');
		const formatted = cleaned
			.slice(0, 16)
			.match(/.{1,4}/g)
			?.join(' ') || '';
		setNumero(formatted);
	};

	useEffect(() => {
		if (!isEditing) {
			setIsCatOpen(false);
		}
	}, [isEditing]);

	const currentIcon = banco.toLowerCase() === 'visa' ? visaIcon :
		banco.toLowerCase() === 'mastercard' ? masterIcon :
			require('../../assets/icons/default.png');

	const frontInterpolate = flipAnimation.interpolate({
		inputRange: [0, 1],
		outputRange: ['0deg', '180deg'],
	});

	const backInterpolate = flipAnimation.interpolate({
		inputRange: [0, 1],
		outputRange: ['180deg', '360deg'],
	});

	const frontAnimatedStyle = {
		transform: [{ rotateY: frontInterpolate }],
	};

	const backAnimatedStyle = {
		transform: [{ rotateY: backInterpolate }],
	};

	if (!tarjeta) return null;

	return (
		<View className="flex-1">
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

			{/* tarjeta */}
			<View className="flex mx-5 mb-4">
				{/* Front of card */}
				<Animated.View
					style={[
						styles.cardContainer,
						frontAnimatedStyle,
						{ backfaceVisibility: 'hidden' },
					]}
				>
					<TarjetaCard
						numero={numero || '**** **** **** ****'}
						Icon={currentIcon}
						name={nombre || '******'}
						fecha={fecha || '--/--'}
						colors={availableColors[colorIndex]}
						variant="front"
					/>
				</Animated.View>

				{/* Back of card */}
				<Animated.View
					style={[
						styles.cardContainer,
						backAnimatedStyle,
						{ backfaceVisibility: 'hidden', position: 'absolute', top: 0, left: 0, right: 0 },
					]}
				>
					<TarjetaCard
						titular={titular || '****** ******'}
						Icon={currentIcon}
						name={nombre || '******'}
						cvv={cvv || '---'}
						colors={availableColors[colorIndex]}
						variant="back"
					/>
				</Animated.View>
			</View>

			<ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>


				{/* botones */}
				<View className="bg-card mb-6 rounded-full p-1 flex flex-row gap-2 mx-auto justify-center border border-border">
					{/* flip */}
					<TouchableOpacity
						className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
						activeOpacity={0.6}
						onPress={handleFlip}
					>
						<Refresh color="white" size={20} />
					</TouchableOpacity>

					{/* color swatch (solo en modo edición) */}
					{isEditing && (
						<TouchableOpacity
							className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
							onPress={() => setColorIndex((prev) => (prev + 1) % availableColors.length)}
						>
							<ColorSwatch color="white" size={20} />
						</TouchableOpacity>
					)}

					{/* favorito */}
					<TouchableOpacity
						className={`rounded-full h-boton w-boton items-center justify-center border border-border ${isFavorite ? 'bg-color' : 'bg-trans'}`}
						activeOpacity={0.6}
						onPress={handleFavorite}
					>
						<Star1 color={'white'} size={20} />
					</TouchableOpacity>
				</View>

				{/* formulario */}
				<FadeSlideView>
					<View className="flex mx-5 gap-6">
						<TouchableOpacity
							onPress={() => isEditing && setIsCatOpen(!isCatOpen)}
							activeOpacity={isEditing ? 0.7 : 1}
							className="bg-card rounded-rounded2 h-[5.5rem] px-5 border border-border flex-row items-center justify-between"
						>
							<Texto className="mx-2 flex-1 text-primario text-h3">
								{banco}
							</Texto>
							{isEditing && (
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<ArrowDown2 color="white" size={16} />
								</View>
							)}
						</TouchableOpacity>

						{isCatOpen && (
							<FadeSlideView>
								<View className=" rounded-rounded2 bg-card border border-border overflow-hidden">
									{['Visa', 'Mastercard'].map((item, index) => (
										<TouchableOpacity
											key={index}
											onPress={() => {
												setBanco(item);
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
								placeholderTextColor="#696873"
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
								value={titular}
								onChangeText={setTitular}
								editable={isEditing}
								placeholderTextColor="#696873"
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(titular)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={numero}
								onChangeText={handleNumeroChange}
								editable={isEditing}
								keyboardType="number-pad"
								placeholderTextColor="#696873"
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(numero)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="flex-row gap-6">
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<TextInput
									className="text-primario text-h3 mx-2 flex-1 h-full"
									value={fecha}
									onChangeText={handleFechaChange}
									editable={isEditing}
									keyboardType="number-pad"
									placeholderTextColor="#696873"
									style={{ fontFamily: 'GoogleSans' }}
								/>
								<TouchableOpacity
									onPress={() => copyToClipboard(fecha)}
									className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
								>
									<Copy color="white" size={16} />
								</TouchableOpacity>
							</View>
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<TextInput
									className="text-primario text-h3 mx-2 flex-1 h-full"
									value={cvv}
									onChangeText={(text) => setCvv(text.replace(/[^0-9]/g, ''))}
									editable={isEditing}
									keyboardType="number-pad"
									maxLength={3}
									placeholderTextColor="#696873"
									style={{ fontFamily: 'GoogleSans' }}
								/>
								<TouchableOpacity
									onPress={() => copyToClipboard(cvv)}
									className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
								>
									<Copy color="white" size={16} />
								</TouchableOpacity>
							</View>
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

const styles = StyleSheet.create({
	cardContainer: {
		width: '100%',
	},
});
