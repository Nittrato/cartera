import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, TouchableOpacity, ScrollView, Image } from 'react-native';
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
	const { id } = useLocalSearchParams<{ id: string }>();
	const contra = contras.find(contra => contra.id === id);
	const [showCopied, setShowCopied] = useState(false);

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
				rightIcon={<Edit color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<View className="flex-1">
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
							<Texto className="text-primario text-h3 mx-2">
								{contra.categoria}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<ArrowDown2 color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.name}
							</Texto>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.name)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.email}
							</Texto>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.email)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.password}
							</Texto>
							<TouchableOpacity
								onPress={() => copyToClipboard(contra.password)}
								className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center"
							>
								<Copy color="white" size={16} />
							</TouchableOpacity>
						</View>

					</View>
				</FadeSlideView>
			</View>

			{/* Mensaje de confirmación en la parte inferior */}
			{showCopied && (
				<View className="absolute bottom-12 self-center bg-card px-8 py-4 border border-border rounded-rounded">
					<Texto className="text-white text-h4">Copiado</Texto>
				</View>
			)}
		</View>
	);
}
