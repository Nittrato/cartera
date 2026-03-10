import { View, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import { perfil, contras } from '../../lib/data';
import ContrasList from '../../components/ContrasList';

export default function Home() {
	const { nombre } = perfil;

	// Obtener los últimos 5 elementos
	const recentContras = contras.slice(-5);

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

			{/* pin de tarjetas */}
			<View className="flex flex-col my-8 gap-6"></View>
			<ScrollView
				className="flex flex-row w-full overflow-visible px-5"
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={{ paddingRight: 30 }}
				horizontal
			>
				{/* aca deberia ir la tarjeta "favorita" */}
			</ScrollView>

			{/* lista de contras */}
			<View className="flex flex-col">
				<Texto className="text-segundario text-h3 mx-6">Reciente</Texto>
				<ContrasList filteredContras={recentContras} />
			</View>
		</ScrollView>
	);
}
