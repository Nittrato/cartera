import { View, Image, ViewStyle } from 'react-native';
import Texto from '../template/Texto';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageSourcePropType } from 'react-native';

interface TarjetaCardProps {
	numero?: string;
	Icon: ImageSourcePropType;
	name: string;
	fecha?: string;
	titular?: string;
	cvv?: string;
	colors: any;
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
			style={[
				{
					borderRadius: 40,
					height: 230,
					padding: 16,
					justifyContent: 'space-between',
					overflow: 'hidden',
				},
				style,
			]}
		>
			{/* Fondo con patrón del número de la tarjeta */}
			<View
				className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
				style={{ overflow: 'hidden' }}
			>
				<Texto
					numberOfLines={1}
					style={{ width: 800 }}
					className="absolute -left-10 bottom-12 text-[5rem] font-pixel text-white opacity-15"
				>
					{patternText}
				</Texto>
				<Texto
					numberOfLines={1}
					style={{ width: 800 }}
					className="absolute -right-20 top-0 text-[7rem] font-pixel text-white opacity-15"
				>
					{patternText}
				</Texto>
			</View>

			{/* contenido */}
			<View className="flex  flex-row items-center justify-between">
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
					<Texto className="text-[1.5rem] text-primario font-pixel tracking-[-1px]">
						{name}
					</Texto>
				</View>
			</View>
			<View className="flex flex-row p-2 justify-between items-end">
				<Texto className="text-primario text-[2.1rem] font-pixel tracking-[-1px] max-w-[80%]">
					{mainText}
				</Texto>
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
