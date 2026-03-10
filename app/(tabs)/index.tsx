import { View, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import ContraCard from '../../components/ContraCard';
import { perfil } from '../../lib/data';

export default function Home() {
	const { nombre } = perfil;

	return (
		<ScrollView
			className="flex-1"
			contentContainerStyle={{ paddingBottom: 100 }}
			showsVerticalScrollIndicator={false}
		>
			{/* presentacion */}
			<View className="flex flex-col pt-16 mx-6">
				<Texto className="text-segundario text-h3">
					Bienvenido de nuevo 👏
				</Texto>
				<Texto className="text-primario text-h2">
					Bienvenido {nombre}
				</Texto>
			</View>

			<View>
				<Texto>Reciente</Texto>
				<ContraCard/>
			</View>
		</ScrollView>
	);
}
