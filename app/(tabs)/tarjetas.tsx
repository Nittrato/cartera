import { View, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import HeroBar from '../../components/HeroBar';
import TarjetaCard from '../../components/TarjetaCard';

export default function Tarjetas() {
	return (
		<View className="flex-1">
			<HeroBar
				title="Tarjetas"
				rightIcon={<Add color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<TarjetaCard />
			</ScrollView>
		</View>
	);
}
