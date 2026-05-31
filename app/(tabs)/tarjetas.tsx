import { useState, useCallback } from 'react';
import { View, ScrollView } from 'react-native';
import { Add } from 'iconsax-react-nativejs';
import { tarjetas } from '../../lib/data';
import { router } from 'expo-router';
import HeroBar from '../../template/HeroBar';
import { FadeSlideView, ScaleButton } from '../../template/AnimatedElements';
import TarjetaCard from '../../components/TarjetaCard';
import { useFocusEffect } from '@react-navigation/native'; // Importar useFocusEffect

export default function Tarjetas() {
	// Estado para la lista completa de tarjetas, se actualizará al enfocar la pantalla
	const [allTarjetas, setAllTarjetas] = useState(tarjetas);

	useFocusEffect(
		// Re-evaluar todas las tarjetas cada vez que la pantalla Tarjetas se enfoca
		useCallback(() => {
			setAllTarjetas([...tarjetas]); // Crear una nueva referencia de array para forzar el re-renderizado
		}, [])
	);

	return (
		<View className="flex-1">
			<HeroBar
				title="Tarjetas"
				rightIcon={<Add color="white" size={20} />}
				onRightPress={() => router.push('/tarjeta/AddTarjeta')}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<FadeSlideView>
					<View className="flex-1 gap-4 mx-5">
						{allTarjetas.map(
							(
								tarjeta // Usar el estado allTarjetas
							) => (
								<ScaleButton
									key={tarjeta.id}
									onPress={() =>
										router.push(`/tarjeta/${tarjeta.id}`)
									}
								>
									<TarjetaCard
										numero={tarjeta.numero}
										Icon={tarjeta.Icon}
										name={tarjeta.name}
										fecha={tarjeta.fecha}
										colors={tarjeta.colors}
									/>
								</ScaleButton>
							)
						)}
					</View>
				</FadeSlideView>
			</ScrollView>
		</View>
	);
}
