import { View, ScrollView } from 'react-native';
import HeroBar from '../../components/HeroBar';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import Texto from '../../components/Texto';

export default function Docs() {
	return (
		<View className="flex-1">
			<HeroBar
				title="Documentos"
				rightIcon={<Add color="white" className="icon" />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<View className="flex items-center justify-center h-screen">
					<Texto className="text-primario text-h2">Documentos</Texto>
				</View>
			</ScrollView>
		</View>
	);
}
