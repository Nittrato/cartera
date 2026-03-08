import { View, ScrollView } from 'react-native';
import HeroBar from '../../components/HeroBar';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import Texto from '../../components/Texto';

export default function TarjetPage() {
	return (
		<View className="flex-1">
			<HeroBar
				title="tarjeta"
				rightIcon={<Add color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<View className="flex items-center justify-center h-screen">
					<Texto className="text-primario text-h2">pagina de tarjeta id</Texto>
				</View>
			</ScrollView>
		</View>
	);
}
