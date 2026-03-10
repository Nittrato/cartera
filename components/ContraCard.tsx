import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import Texto from './Texto';
import { contras } from '../lib/data';
import { useRouter } from 'expo-router';
import { ScaleButton, FadeSlideView } from '../components/AnimatedElements';

export default function ContraCard() {
	const router = useRouter();
	const [selectedCategory, setSelectedCategory] = useState('Todos');

	// Extraer categorías únicas de la data
	const categories = [
		'Todos',
		...Array.from(new Set(contras.map(c => c.categoria))),
	];

	// Filtrar las contraseñas según la categoría seleccionada
	const filteredContras =
		selectedCategory === 'Todos'
			? contras
			: contras.filter(c => c.categoria === selectedCategory);

	// Función para obtener la cantidad de items por categoría
	const getCategoryCount = (cat: string) => {
		if (cat === 'Todos') return contras.length;
		return contras.filter(c => c.categoria === cat).length;
	};

	return (
		<View className="flex flex-col gap-6">
			<ScrollView
				className="flex flex-row w-full overflow-visible py-2 px-5"
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={{ paddingRight: 30 }}
				horizontal
			>
				<View className="flex flex-row gap-4">
					{categories.map(categoria => {
						const isSelected = selectedCategory === categoria;
						return (
							<ScaleButton
								key={categoria}
								activeOpacity={0.8}
								onPress={() => setSelectedCategory(categoria)}
								className={`flex flex-row p-4 rounded-rounded justify-center items-center ${
									isSelected
										? 'bg-color'
										: 'bg-card border border-border'
								}`}
							>
								<Texto className="text-primario text-h4 mx-2">
									{categoria}
								</Texto>
								<View
									className={`flex w-8 h-8 rounded-full items-center justify-center ${
										isSelected ? 'bg-primario' : 'bg-trans'
									}`}
								>
									<Texto
										className={
											isSelected
												? 'text-color text-base'
												: 'text-primario text-base'
										}
									>
										{getCategoryCount(categoria)}
									</Texto>
								</View>
							</ScaleButton>
						);
					})}
				</View>
			</ScrollView>
			<FadeSlideView>
				<View className="flex-1 gap-6 mx-5">
					{filteredContras.map(contra => (
					<ScaleButton
						key={contra.id}
						onPress={() => router.push(`/contra/${contra.id}`)}
						className="flex flex-row items-center gap-4 bg-card border border-border rounded-rounded2 p-4"
						activeOpacity={0.6}
					>
						<View
							style={{
								backgroundColor: `${contra.color}30`,
							}}
							className="flex h-boton w-boton rounded-[1.8rem]  items-center justify-center"
						>
							<Image
								source={contra.Icon}
								style={{ width: 28, height: 28 }}
								resizeMode="contain"
							/>
						</View>
						<View className="flex flex-col gap-1">
							<Texto className="text-primario text-h3">
								{contra.name}
							</Texto>
							<Texto className="text-segundario text-h4">
								{contra.email}
							</Texto>
						</View>
					</ScaleButton>
				))}
				</View>
			</FadeSlideView>
		</View>
	);
}
