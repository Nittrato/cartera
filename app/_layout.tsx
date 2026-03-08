import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import '../global.css';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Prevenir que la splash screen se oculte automáticamente
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [loaded, error] = useFonts({
		GoogleSans: require('../assets/fonts/GoogleSansFlex.ttf'),
		Doto: require('../assets/fonts/Doto_Rounded-Black.ttf'),
	});

	useEffect(() => {
		if (loaded || error) {
			SplashScreen.hideAsync();
		}
	}, [loaded, error]);

	if (!loaded && !error) {
		return null;
	}

	return (
		<SafeAreaProvider
			style={{ flex: 1, backgroundColor: '#17141F', paddingTop: Constants.statusBarHeight }}
		>
			<StatusBar style="light" />
			<Stack
				screenOptions={{
					headerShown: false,
					contentStyle: { backgroundColor: '#17141F' },
					animation: 'fade_from_bottom'
				}}
			/>
		</SafeAreaProvider>
	);
}

