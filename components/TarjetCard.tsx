import { View, Image, Text } from 'react-native';
import Texto from './Texto';
import { tarjetas } from '../lib/data';
import { TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function ContraCard() {
	return (
		<View className="flex-1 gap-4">
			{tarjetas.map(tarjeta => (
				<View
					style={{
						backgroundColor: tarjeta.color,
					}}
					key={tarjeta.id}
					className="bg-color rounded-[2.5rem] h-60 p-4 flex flex-col justify-between"
				>
					<View className="flex flex-row items-center justify-between">
						<Image
							source={tarjeta.Icon}
							resizeMode="contain"
							style={{
								width: 38,
								height: 38,
								marginHorizontal: 6,
							}}
						/>
						<View className="bg-fondo px-6 py-4 rounded-rounded">
							<Text className="text-[1.5rem] text-primario font-doto tracking-[-1px]">
								{tarjeta.name}
							</Text>
						</View>
					</View>
					<View className="flex flex-row items-center justify-between  p-2">
						<Text className="text-primario text-[2rem] font-doto tracking-[-1px]">
							{tarjeta.numero}
						</Text>
						<View className="flex flex-col items-end">
							<Texto className="text-base text-border">
								Valido hasta:
							</Texto>
							<Texto className="text-h4 text-primario">
								{tarjeta.fecha}
							</Texto>
						</View>
					</View>
				</View>
			))}
		</View>
	);
}
