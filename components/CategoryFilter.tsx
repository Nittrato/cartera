import { View, ScrollView, TouchableOpacity } from 'react-native';
import Texto from './Texto';
import { ScaleButton } from '../components/AnimatedElements';

interface CategoryFilterProps {
	categories: string[];
	selectedCategory: string;
	onSelectCategory: (category: string) => void;
	getCategoryCount: (cat: string) => number;
}

export default function CategoryFilter({
	categories,
	selectedCategory,
	onSelectCategory,
	getCategoryCount,
}: CategoryFilterProps) {
	return (
		<ScrollView
			className="flex-1"
			showsHorizontalScrollIndicator={false}
			horizontal
		>
			<View className="flex flex-row gap-4 px-4">
				{categories.map(categoria => {
					const isSelected = selectedCategory === categoria;
					return (
						<ScaleButton
							key={categoria}
							activeOpacity={0.8}
							onPress={() => onSelectCategory(categoria)}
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
	);
}
