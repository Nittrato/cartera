import { View, TouchableOpacity } from 'react-native';
import { ScaleButton } from './AnimatedElements';
import { router } from 'expo-router';
import Texto from './Texto';
import { ArrowLeft2 } from 'iconsax-react-nativejs';
import React from 'react';

interface HeroBarProps {
	title: string;
	leftIcon?: React.ReactNode;
	onLeftPress?: () => void;
	rightIcon?: React.ReactNode;
	onRightPress?: () => void;
	containerClassName?: string;
}

export default function HeroBar({
	title,
	leftIcon,
	onLeftPress,
	rightIcon,
	onRightPress,
	containerClassName = 'flex flex-row p-6 justify-between items-center z-50',
}: HeroBarProps) {
	return (
		<View className={containerClassName}>
			<TouchableOpacity
				className="bg-card border border-border w-boton h-boton rounded-rounded items-center justify-center z-10"
				onPress={onLeftPress ? onLeftPress : () => router.back()}
				activeOpacity={0.6}
			>
				{leftIcon ? leftIcon : <ArrowLeft2 color="white" className="icon" />}
			</TouchableOpacity>
			
			<Texto className="text-primario absolute left-0 right-0 text-center text-h3 justify-center">
				{title}
			</Texto>
			
			{rightIcon && (
				<TouchableOpacity
					className="bg-color w-[6.5rem] h-boton rounded-rounded items-center justify-center z-10"
					onPress={onRightPress}
					activeOpacity={0.6}
				>
					{rightIcon}
				</TouchableOpacity>
			)}
		</View>
	);
}
