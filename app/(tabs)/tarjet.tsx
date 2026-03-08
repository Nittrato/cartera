import { View, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import HeroBar from '../../components/HeroBar';

export default function Tarjet() {
	return (
		<View className="flex-1">
			<HeroBar
				title="Tarjetas"
				rightIcon={<Add color="white" className="icon" />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<View className="flex items-center justify-center h-screen">
					<Texto className="text-primario text-h2">Tarjetas</Texto>
				</View>
			</ScrollView>
		</View>
	);
}
