import { View, Image, Text } from 'react-native';
import Texto from './Texto';
import { tarjetas } from '../lib/data';
import { TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { FadeSlideView, ScaleButton } from './AnimatedElements';

export default function TarjetaCard() {
	return (
		<FadeSlideView>
			<View className="flex-1 gap-4 mx-5 pt-4">
			{tarjetas.map(tarjeta => (
				<ScaleButton key={tarjeta.id} onPress={() => router.push(`/tarjeta/${tarjeta.id}`)}>
					<LinearGradient
					colors={tarjeta.colors as unknown as readonly [string, string, ...string[]]}
					start={{ x: 0, y: 0 }}
					end={{ x: 1, y: 1 }}
					
					className="rounded-[2.5rem] h-60 p-4 flex flex-col justify-between overflow-hidden relative"
				>
					{/* Fondo con patrón del número de la tarjeta */}
					<View className="absolute inset-0 z-0 pointer-events-none">
						<Text
							className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1"
							
						>
							{tarjeta.numero}
						</Text>
						<Text
							className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1"
							
						>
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
				</ScaleButton>
			))}
		</View>
		</FadeSlideView>
	);
}
