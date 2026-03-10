import { View, Image } from 'react-native';
import Texto from './Texto';
import { ScaleButton, FadeSlideView } from '../components/AnimatedElements';
import { useRouter } from 'expo-router';

interface ContraItem {
	id: string;
	name: string;
	Icon: number;
	color: string;
	categoria: string;
	email: string;
	password: string;
}

interface ContrasListProps {
	filteredContras: ContraItem[];
}

export default function ContrasList({ filteredContras }: ContrasListProps) {
	const router = useRouter();

	return (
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
	);
}
