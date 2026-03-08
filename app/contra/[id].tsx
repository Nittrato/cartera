import { router, useLocalSearchParams } from 'expo-router';
import { View, TouchableOpacity, ScrollView, Image } from 'react-native';
import Texto from '../../components/Texto';
import {
	ArrowLeft2,
	TickCircle,
	ArrowDown2,
	Copy,
} from 'iconsax-react-nativejs';
import { FadeSlideView, ScaleButton } from '../../components/AnimatedElements';
import { contras } from '../../lib/data';
import HeroBar from '../../components/HeroBar';
export default function ContraPage() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const contra = contras.find(contra => contra.id === id);

	if (!contra) return null;

	const { name } = contra;

	return (
		<View className="flex-1 bg-fondo">
			{/* Hero Section */}
			<HeroBar
				title={name}
				rightIcon={<TickCircle color="white" className="icon" />}
				onRightPress={() => router.back()}
			/>
			
			<ScrollView className="flex-1">
				{/* icon */}
				<View className="flex h-60 justify-center items-center">
					<TouchableOpacity
						onPress={() => router.back()}
						style={{
							backgroundColor: `${contra.color}30`,
							shadowColor: contra.color,
							shadowOpacity: 0.4,
							shadowRadius: 100,

							elevation: 50,
						}}
						className="flex h-[7rem] w-[7rem] rounded-[3rem] items-center justify-center"
					>
						<Image
							source={contra.Icon}
							style={{ width: 45, height: 45 }}
							resizeMode="contain"
						/>
					</TouchableOpacity>
				</View>

				<FadeSlideView distance={20}>
					<View className="flex mx-6 mt-16 gap-6">
						<View className="bg-card rounded-rounded2 h-[5.5rem] px-5 border  border-border  flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.categoria}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<ArrowDown2 color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.name}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.email}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>

						<View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
							<Texto className="text-primario text-h3 mx-2">
								{contra.password}
							</Texto>
							<View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
								<Copy color="white" size={16} />
							</View>
						</View>
					</View>
				</FadeSlideView>
			</ScrollView>
		</View>
	);
}
