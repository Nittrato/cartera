import { View, Text, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import { perfil, contras, tarjetas, documentos } from '../../lib/data';
import ContrasList from '../../components/ContrasList';
import TarjetaCard from '../../components/TarjetaCard';
import { router } from 'expo-router';
import { ScaleButton, FadeSlideView } from '../../components/AnimatedElements';
import { UserOctagon, Note1 } from 'iconsax-react-nativejs';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native'; // Importar useFocusEffect

export default function Home() {
	const { nombre } = perfil;

	// Estado para las tarjetas favoritas, se actualizará al enfocar la pantalla
	const [favoriteCards, setFavoriteCards] = useState(tarjetas.filter(tarjeta => tarjeta.favorito));
	const [recentContras, setRecentContras] = useState(contras.slice(-5));

	useFocusEffect( // Re-evaluar las tarjetas favoritas cada vez que la pantalla Home se enfoca
		useCallback(() => {
			setFavoriteCards(tarjetas.filter(tarjeta => tarjeta.favorito));
			setRecentContras(contras.slice(-5));
		}, [])
	);

	return (
		<ScrollView
			className="flex-1"
			contentContainerStyle={{ paddingBottom: 100 }}
			showsVerticalScrollIndicator={false}
		>
			{/* presentacion */}
			<View className="flex flex-col pt-16 mx-6">
				<Texto className="text-segundario text-h3">
					Bienvenido de nuevo👏
				</Texto>
				<Texto className="text-primario text-h2">
					Bienvenido {nombre}
				</Texto>
			</View>

			{/* datos personales */}
			<View className='flex mx-6 my-10 flex-row justify-between'>
				<View className='flex flex-col justify-between bg-card p-5 w-[14.5rem] h-40 border border-border rounded-rounded2 z-50'>
					<Texto className='text-primario text-h3'>Documentos</Texto>
					<View className='flex flex-row justify-between items-center'>
						<Texto className='text-primario text-h1'>{documentos.length}</Texto>
						<View className='w-boton h-boton bg-trans border border-trans rounded-rounded items-center justify-center'>
							<Note1 color='white' variant='Bold' size={20} />
						</View>
					</View>
				</View>
				<View className='bg-color flex flex-col gap-2 w-[14.5rem] h-40 justify-center items-center rounded-rounded2 absolute right-0 top-8'>
					<UserOctagon color='white' variant='Bold' size={40} />
					<Text className='text-primario text-h2 font-doto'>{perfil.dni}</Text>
				</View>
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
									colors={tarjeta.colors}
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
