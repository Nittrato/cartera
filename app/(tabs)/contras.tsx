import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import HeroBar from '../../components/HeroBar';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import Texto from '../../components/Texto';
import CategoryFilter from '../../components/CategoryFilter';
import ContrasList from '../../components/ContrasList';
import { contras } from '../../lib/data';

export default function Contras() {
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
		<View className="flex-1">
			{/* Hero Section */}
			<HeroBar
				title="Contraseñas"
				rightIcon={<Add color="white" size={20}/>}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				{/* lista de contras */}
				<CategoryFilter
					categories={categories}
					selectedCategory={selectedCategory}
					onSelectCategory={setSelectedCategory}
					getCategoryCount={getCategoryCount}
				/>
				<ContrasList filteredContras={filteredContras} />
			</ScrollView>
		</View>
	);
}
