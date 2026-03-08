import { View, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import { perfil } from '../../lib/data';

export default function Home() {
	const { nombre } = perfil;

	return (
		<ScrollView
			className="flex-1"
			contentContainerStyle={{ paddingBottom: 100 }}
			showsVerticalScrollIndicator={false}
		>
			<View className="flex flex-col pt-16 mx-6">
				<Texto className="text-segundario text-h3">
					Bienvenido de nuevo 👏
				</Texto>
				<Texto className="text-primario text-h2">
					Bienvenido {nombre}
				</Texto>
			</View>
		</ScrollView>
	);
}
