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

	// menu desplegable de seleccionar categorias
	const [categoria, setCategoria] = useState('');
	const [isOpen, setIsOpen] = useState(false);

	const categoriasUnicas = Array.from(new Set(contras.map(c => c.categoria)));

	// copiar texto
	const copyToClipboard = async (text: string) => {
		await Clipboard.setStringAsync(text);
		setShowCopied(true);
		// Ocultar el mensaje después de 2 segundos
		setTimeout(() => setShowCopied(false), 2000);
	};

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

				<FadeSlideView>
					<View className="flex mx-5 mt-16 gap-6">

						<View className="bg-card rounded-rounded2 h-[5.5rem] px-5 border  border-border  flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								placeholder="Categoría"
								placeholderTextColor="#696873"
								value={categoria}
								onChangeText={setCategoria}
							/>
							<TouchableOpacity
								onPress={() => setIsOpen(!isOpen)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<ArrowDown2 color="white" size={16} />
							</TouchableOpacity>
						</View>

						{isOpen && (
							<View className=" rounded-rounded2 bg-card border border-border overflow-hidden">
								{categoriasUnicas.map((item, index) => (
									<TouchableOpacity
										key={index}
										onPress={() => {
											setCategoria(item);
											setIsOpen(false);
										}}
										className=" p-8"
									>
										<Texto className=" text-primario text-h3">{item}</Texto>
									</TouchableOpacity>
								))}
							</View>
						)}

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={contra.name}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.name)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={contra.email}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.email)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<TextInput
								className="text-primario text-h3 mx-2 flex-1 h-full"
								value={contra.password}
								editable={isEditing}
								style={{ fontFamily: 'GoogleSans' }}
							/>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.password)}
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
