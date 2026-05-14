import { View, ScrollView } from 'react-native';
import { Add } from 'iconsax-react-nativejs';
import { tarjetas } from '../../lib/data';
import { router } from 'expo-router';
import HeroBar from '../../components/HeroBar';
import { FadeSlideView, ScaleButton } from '../../components/AnimatedElements';
import TarjetaCard from '../../components/TarjetaCard';

export default function Tarjetas() {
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
					<View className="flex-1 gap-4 mx-5 pt-4">
						{tarjetas.map(tarjeta => (
							<ScaleButton key={tarjeta.id} onPress={() => router.push(`/tarjeta/${tarjeta.id}`)}>
								<TarjetaCard
									numero={tarjeta.numero}
									Icon={tarjeta.Icon}
									name={tarjeta.name}
									fecha={tarjeta.fecha}
									colors={tarjeta.colors as unknown as readonly [string, string, ...string[]]}
								/>
							</ScaleButton>
						))}
					</View>
				</FadeSlideView>
			</ScrollView>
		</View>
	);
}

