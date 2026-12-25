import { View, Image } from 'react-native';
import Texto from '../template/Texto';
import { ScaleButton, FadeSlideView } from '../template/AnimatedElements';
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
			<View className="flex-1 gap-6 m-screen">
				{filteredContras.map(contra => (
					<ScaleButton
						key={contra.id}
						onPress={() => router.push(`/contra/${contra.id}`)}
					>
						<View className="flex-row items-center gap-4 bg-card border border-border rounded-rounded2 p-4">
							<View
								style={{
									backgroundColor: `${contra.color}30`,
								}}
								className="flex h-alto w-ancho rounded-[1.8rem] items-center justify-center"
							>
								<Image
									source={contra.Icon}
									style={{ width: 28, height: 28 }}
									resizeMode="contain"
								/>
							</View>
							<View className="flex flex-col flex-1">
								<Texto className="text-primario text-h3">
									{contra.name}
								</Texto>
								<Texto className="text-segundario text-h4">
									{contra.email}
								</Texto>
							</View>
						</View>
					</ScaleButton>
				))}
			</View>
		</FadeSlideView>
	);
}
