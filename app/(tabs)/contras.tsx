import { View, ScrollView } from 'react-native';
import HeroBar from '../../components/HeroBar';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import Texto from '../../components/Texto';
import ContraCard from '../../components/ContraCard';

export default function Contras() {
	return (
		<View className="flex-1">
			{/* Hero Section */}
			<HeroBar
				title="Contraseñas"
				rightIcon={<Add color="white" className="icon" />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				{/* lista de contras */}
				<ContraCard />
			</ScrollView>
		</View>
	);
}
