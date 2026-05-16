import { useState, useCallback } from 'react';
import { View, ScrollView } from 'react-native';
import HeroBar from '../../components/HeroBar';
import { Add } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import CategoryFilter from '../../components/CategoryFilter';
import ContrasList from '../../components/ContrasList';
import { contras } from '../../lib/data';
import { useFocusEffect } from '@react-navigation/native'; // Importar useFocusEffect

export default function Contras() {
	const [selectedCategory, setSelectedCategory] = useState('Todos');

	// Extraer categorías únicas de la data
	const categories = [
		'Todos',
		...Array.from(new Set(contras.map(c => c.categoria))), // Se mantiene aquí para obtener todas las categorías posibles
	];

	// Estado para la lista completa de contraseñas, se actualizará al enfocar la pantalla
	const [allContras, setAllContras] = useState(contras);

	useFocusEffect( // Re-evaluar todas las contraseñas cada vez que la pantalla Contras se enfoca
		useCallback(() => {
			setAllContras([...contras]); // Crear una nueva referencia de array para forzar el re-renderizado
		}, [])
	);

	// Filtrar las contraseñas según la categoría seleccionada
	const filteredContras =
		selectedCategory === 'Todos'
			? allContras // Usar allContras
			: allContras.filter(c => c.categoria === selectedCategory); // Usar allContras

	// Función para obtener la cantidad de items por categoría
	const getCategoryCount = (cat: string) => {
		if (cat === 'Todos') return allContras.length; // Usar allContras
		return allContras.filter(c => c.categoria === cat).length; // Usar allContras
	};

	return (
		<View className="flex-1">
			{/* Hero Section */}
			<HeroBar
				title="Contraseñas"
				rightIcon={<Add color="white" size={20} />}
				onRightPress={() => router.push('/contra/AddContra')}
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
