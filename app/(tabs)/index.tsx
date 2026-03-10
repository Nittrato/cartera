import { View, ScrollView, useWindowDimensions } from 'react-native';
import Texto from '../../components/Texto';
import { perfil, contras, tarjetas } from '../../lib/data';
import ContrasList from '../../components/ContrasList';
import TarjetaCard from '../../components/TarjetaCard';
import { router } from 'expo-router';
import { ScaleButton, FadeSlideView } from '../../components/AnimatedElements';

export default function Home() {
	const { nombre } = perfil;

	// Obtener los últimos 5 elementos
	const recentContras = contras.slice(-5);

	// Filtrar tarjetas favoritas
	const favoriteCards = tarjetas.filter(tarjeta => tarjeta.favorito);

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

			{/* pin de tarjetas favoritas */}

			<ScrollView
				className="flex-1"
				showsHorizontalScrollIndicator={false}
				horizontal
			>
				<FadeSlideView>
					<View className="flex-1 flex-row py-6">
						{favoriteCards.map(tarjeta => (
							<ScaleButton
								key={tarjeta.id}
								onPress={() =>
									router.push(`/tarjeta/${tarjeta.id}`)
								}
								className='w-screen px-5'
								
							>
								<TarjetaCard
									numero={tarjeta.numero}
									Icon={tarjeta.Icon}
									name={tarjeta.name}
									fecha={tarjeta.fecha}
									colors={
										tarjeta.colors as unknown as readonly [
											string,
											string,
											...string[],
										]
									}
									variant="front"
								/>
							</ScaleButton>
						))}
					</View>
				</FadeSlideView>
			</ScrollView>

			{/* lista de contras */}
			<View className="flex flex-col">
				<Texto className="text-segundario text-h3 mx-6">Reciente</Texto>
				<ContrasList filteredContras={recentContras} />
			</View>
		</ScrollView>
	);
}
