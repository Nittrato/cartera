import { View, Text, Image, ViewStyle } from 'react-native';
import Texto from './Texto';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageSourcePropType } from 'react-native';

interface TarjetaCardProps {
	numero?: string;
	Icon: ImageSourcePropType;
	name: string;
	fecha?: string;
	titular?: string;
	cvv?: string;
	colors: readonly [string, string, ...string[]] | readonly [string, string];
	style?: ViewStyle;
	variant?: 'front' | 'back';
}

export default function TarjetaCard({
	numero,
	Icon,
	name,
	fecha,
	titular,
	cvv,
	colors,
	style,
	variant = 'front',
}: TarjetaCardProps) {
	const patternText = variant === 'back' ? titular : numero;
	const mainText = variant === 'back' ? titular : numero;
	const bottomLabel = variant === 'back' ? 'cvv:' : 'Valido hasta:';
	const bottomValue = variant === 'back' ? cvv : fecha;

	return (
		<LinearGradient
			colors={colors}
			start={{ x: 0, y: 0 }}
			end={{ x: 1, y: 1 }}
			className="rounded-[2.5rem] h-64 p-4 flex flex-col justify-between overflow-hidden"
			style={style}
		>
			{/* Fondo con patrón del número de la tarjeta */}
			<View className="absolute inset-0 z-0 pointer-events-none">
				<Text className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1">
					{patternText}
				</Text>
				<Text className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1">
					{patternText}
				</Text>
			</View>

			{/* contenido */}
			<View className="flex flex-row items-center justify-between">
				<Image
					source={Icon}
					resizeMode="contain"
					style={{
						width: 38,
						height: 38,
						marginHorizontal: 6,
					}}
				/>
				<View className="bg-fondo px-6 py-4 rounded-rounded">
					<Text className="text-[1.5rem] text-primario font-doto tracking-[-1px]">
						{name}
					</Text>
				</View>
			</View>
			<View className="flex flex-row p-2 justify-between items-end">
				<Text className="text-primario text-[2rem] font-doto tracking-[-1px] max-w-[80%]">
						{mainText}
					</Text>
				<View className="flex flex-col items-end">
					<Texto className="text-base text-primario/50">
						{bottomLabel}
					</Texto>
					<Texto className="text-h4 text-primario">
						{bottomValue}
					</Texto>
				</View>
			</View>
		</LinearGradient>
	);
}
