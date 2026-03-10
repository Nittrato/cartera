import { router, useLocalSearchParams } from 'expo-router';

import { View, ScrollView, Text, Image, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HeroBar from '../../components/HeroBar';
import {
	TickCircle,
	Eye,
	Refresh,
	Star1,
	Copy,
	ArrowDown2,
} from 'iconsax-react-nativejs';
import Texto from '../../components/Texto';
import { tarjetas } from '../../lib/data';
import { FadeSlideView } from '../../components/AnimatedElements';
import { useRef, useState } from 'react';

export default function TarjetPage() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const tarjeta = tarjetas.find(tarjeta => tarjeta.id === id);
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
				title={tarjeta.name}
				rightIcon={<TickCircle color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<View className="flex">
				{/* tarjeta */}
				<View className="mx-5 relative">
						{/* Front of card */}
						<Animated.View
							style={[
								styles.cardContainer,
								frontAnimatedStyle,
								{ backfaceVisibility: 'hidden' },
							]}
						>
							<LinearGradient
								colors={
									tarjeta.colors as unknown as readonly [
										string,
										string,
										...string[],
									]
								}
								start={{ x: 0, y: 0 }}
								end={{ x: 1, y: 1 }}
								className="rounded-[2.5rem] h-60 p-4 flex flex-col justify-between overflow-hidden absolute w-full"
							>
								{/* Fondo con patrón del número de la tarjeta */}
								<View className="absolute inset-0 z-0 pointer-events-none">
									<Text className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1">
										{tarjeta.numero}
									</Text>
									<Text className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1">
										{tarjeta.numero}
									</Text>
								</View>

								{/* contenido */}
								<View className="flex flex-row items-center justify-between">
									<Image
										source={tarjeta.Icon}
										resizeMode="contain"
										style={{
											width: 38,
											height: 38,
											marginHorizontal: 6,
										}}
									/>
									<View className="bg-fondo px-6 py-4 rounded-rounded">
										<Text className="text-[1.5rem] text-primario font-doto tracking-[-1px]">
											{tarjeta.name}
										</Text>
									</View>
								</View>
								<View className="flex flex-row items-end justify-between  p-2">
									<Text className="text-primario text-[2rem] font-doto tracking-[-1px]">
										{tarjeta.numero}
									</Text>
									<View className="flex flex-col items-end">
										<Texto className="text-base text-primario/50">
											Valido hasta:
										</Texto>
										<Texto className="text-h4 text-primario">
											{tarjeta.fecha}
										</Texto>
									</View>
								</View>
							</LinearGradient>
						</Animated.View>

						{/* Back of card */}
						<Animated.View
							style={[
								styles.cardContainer,
								backAnimatedStyle,
								{ backfaceVisibility: 'hidden' },
							]}
						>
							<LinearGradient
								colors={
									tarjeta.colors as unknown as readonly [
										string,
										string,
										...string[],
									]
								}
								start={{ x: 0, y: 0 }}
								end={{ x: 1, y: 1 }}
								className="rounded-[2.5rem] h-60 p-4 flex flex-col justify-between overflow-hidden relative"
							>
								{/* Fondo con patrón del número de la tarjeta */}
								<View className="absolute inset-0 z-0 pointer-events-none">
									<Text className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1">
										{tarjeta.titular}
									</Text>
									<Text className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1">
										{tarjeta.titular}
									</Text>
								</View>

								{/* contenido */}
								<View className="flex flex-row items-center justify-between">
									<Image
										source={tarjeta.Icon}
										resizeMode="contain"
										style={{
											width: 38,
											height: 38,
											marginHorizontal: 6,
										}}
									/>
									<View className="bg-fondo px-6 py-4 rounded-rounded">
										<Text className="text-[1.5rem] text-primario font-doto tracking-[-1px]">
											{tarjeta.name}
										</Text>
									</View>
								</View>
								<View className="flex flex-row items-end justify-between  p-2">
									<Text className="text-primario w-2/3 text-[2.2rem] font-doto tracking-[-1px]">
										{tarjeta.titular}
									</Text>
									<View className="flex flex-col items-end">
										<Texto className="text-base text-primario/50">
											cvv:
										</Texto>
										<Texto className="text-h4 text-primario">
											{tarjeta.cvv}
										</Texto>
									</View>
								</View>
							</LinearGradient>
						</Animated.View>
				</View>

				{/* botones */}
				<View className="bg-card my-4 rounded-full p-1 flex flex-row gap-2 mx-auto justify-center border border-border">
					
					<TouchableOpacity
						className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
						activeOpacity={0.6}
						onPress={handleFlip}
					>
						<Refresh color="white" size={20} />
					</TouchableOpacity>
					<TouchableOpacity
						className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
						activeOpacity={0.6}
					>
						<Star1 color="white" size={20} />
					</TouchableOpacity>
				</View>

				{/* formulario */}
				<FadeSlideView>
					<View className="flex mx-5 gap-6">
						<View className="bg-card rounded-rounded2 h-[5.5rem] px-5 border  border-border  flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.banco}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<ArrowDown2 color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.name}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>
						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.titular}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.numero}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>
						<View className="flex-row gap-6">
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<Texto className="text-primario text-h3 mx-2">
									{tarjeta.fecha}
								</Texto>
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<Copy color="white" size={16} />
								</View>
							</View>
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<Texto className="text-primario text-h3 mx-2">
									{tarjeta.cvv}
								</Texto>
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<Copy color="white" size={16} />
								</View>
							</View>
						</View>
					</View>
				</FadeSlideView>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	cardContainer: {
		width: '100%',
	},
});
