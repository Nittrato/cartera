import { router, useLocalSearchParams } from 'expo-router';

import { View, ScrollView, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import HeroBar from '../../components/HeroBar';
import {
	TickCircle,
	Refresh,
	Star1,
	Copy,
	ArrowDown2,
} from 'iconsax-react-nativejs';
import Texto from '../../components/Texto';
import { tarjetas } from '../../lib/data';
import { FadeSlideView } from '../../components/AnimatedElements';
import TarjetaCard from '../../components/TarjetaCard';
import { useRef, useState } from 'react';

export default function TarjetPage() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const tarjeta = tarjetas.find(tarjeta => tarjeta.id === id);
	const [isFlipped, setIsFlipped] = useState(false);
	const [isFavorite, setIsFavorite] = useState(tarjeta?.favorito || false);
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
				<View className="flex mx-5">
					{/* Front of card */}
					<Animated.View
						style={[
							styles.cardContainer,
							frontAnimatedStyle,
							{ backfaceVisibility: 'hidden', position: 'absolute' },
						]}
					>
						<TarjetaCard
							numero={tarjeta.numero}
							Icon={tarjeta.Icon}
							name={tarjeta.name}
							fecha={tarjeta.fecha}
							colors={tarjeta.colors as unknown as readonly [string, string, ...string[]]}
							variant="front"
						/>
					</Animated.View>

					{/* Back of card */}
					<Animated.View
						style={[
							styles.cardContainer,
							backAnimatedStyle,
							{ backfaceVisibility: 'hidden' },
						]}
					>
						<TarjetaCard
							titular={tarjeta.titular}
							Icon={tarjeta.Icon}
							name={tarjeta.name}
							cvv={tarjeta.cvv}
							colors={tarjeta.colors as unknown as readonly [string, string, ...string[]]}
							variant="back"
						/>
					</Animated.View>
				</View>

				{/* botones */}
				<View className="bg-card my-4 rounded-full p-1 flex flex-row gap-2 mx-auto justify-center border border-border">
					{/* flip */}
					<TouchableOpacity
						className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
						activeOpacity={0.6}
						onPress={handleFlip}
					>
						<Refresh color="white" size={20} />
					</TouchableOpacity>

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
