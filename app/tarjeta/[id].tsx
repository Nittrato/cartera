import { router, useLocalSearchParams } from 'expo-router';

import { View, ScrollView, Text, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HeroBar from '../../components/HeroBar';
import {
	TickCircle,
	Eye,
	Refresh,
	Star1,
	Copy,
	ArrowDown2,
} from 'iconsax-react-nativejs';
import Texto from '../../components/Texto';
import { tarjetas } from '../../lib/data';
import { FadeSlideView } from '../../components/AnimatedElements';

export default function TarjetPage() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const tarjeta = tarjetas.find(tarjeta => tarjeta.id === id);

	if (!tarjeta) return null;

	return (
		<View className="flex-1">
			<HeroBar
				title={tarjeta.name}
				rightIcon={<TickCircle color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<View
				className="flex-1"
							>
				{/* tajeta */}
				<View className="flex mx-5 my-2 flex-col gap-5">
					<LinearGradient
						colors={
							tarjeta.colors as unknown as readonly [
								string,
								string,
								...string[],
							]
						}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 1 }}
						className="rounded-[2.5rem] h-60 p-4 flex flex-col justify-between overflow-hidden relative"
					>
						{/* Fondo con patrón del número de la tarjeta */}
						<View className="absolute inset-0 z-0 pointer-events-none">
							<Text className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1">
								{tarjeta.numero}
							</Text>
							<Text className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1">
								{tarjeta.numero}
							</Text>
						</View>

						{/* contenido */}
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
						<View className="flex flex-row items-end justify-between  p-2">
							<Text className="text-primario text-[2rem] font-doto tracking-[-1px]">
								{tarjeta.numero}
							</Text>
							<View className="flex flex-col items-end">
								<Texto className="text-base text-primario/50">
									Valido hasta:
								</Texto>
								<Texto className="text-h4 text-primario">
									{tarjeta.fecha}
								</Texto>
							</View>
						</View>
					</LinearGradient>

					<LinearGradient
						colors={
							tarjeta.colors as unknown as readonly [
								string,
								string,
								...string[],
							]
						}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 1 }}
						className="rounded-[2.5rem] h-60 p-4 flex flex-col justify-between overflow-hidden relative"
					>
						{/* Fondo con patrón del número de la tarjeta */}
						<View className="absolute inset-0 z-0 pointer-events-none">
							<Text className="absolute -left-10 bottom-12 text-[5rem] font-doto text-white opacity-15 line-clamp-1">
								{tarjeta.titular}
							</Text>
							<Text className="absolute -right-20 top-0 text-[7rem] font-doto text-white opacity-15 line-clamp-1">
								{tarjeta.titular}
							</Text>
						</View>

						{/* contenido */}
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
						<View className="flex flex-row items-end justify-between  p-2">
							<Text className="text-primario w-2/3 text-[2.2rem] font-doto tracking-[-1px]">
								{tarjeta.titular}
							</Text>
							<View className="flex flex-col items-end">
								<Texto className="text-base text-primario/50">
									cvv:
								</Texto>
								<Texto className="text-h4 text-primario">
									{tarjeta.cvv}
								</Texto>
							</View>
						</View>
					</LinearGradient>

					{/* botones */}
					<View className="bg-card rounded-full p-1 flex flex-row gap-2 mx-auto justify-center border border-border">
						<View className="bg-color rounded-full h-boton w-boton justify-center items-center">
							<Eye color="white" size={20} />
						</View>
						<View className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border">
							<Refresh color="white" size={20} />
						</View>
						<View className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border">
							<Star1 color="white" size={20} />
						</View>
					</View>
				</View>

				{/* formulario */}
				<FadeSlideView>
					<View className="flex mx-5 mt-3 gap-6">
						<View className="bg-card rounded-rounded2 h-[5.5rem] px-5 border  border-border  flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.banco}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<ArrowDown2 color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.name}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>
						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.titular}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{tarjeta.numero}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>
						<View className="flex-row gap-6">
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<Texto className="text-primario text-h3 mx-2">
									{tarjeta.fecha}
								</Texto>
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<Copy color="white" size={16} />
								</View>
							</View>
							<View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
								<Texto className="text-primario text-h3 mx-2">
									{tarjeta.cvv}
								</Texto>
								<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
									<Copy color="white" size={16} />
								</View>
							</View>
						</View>
					</View>
				</FadeSlideView>
			</View>
		</View>
	);
}
