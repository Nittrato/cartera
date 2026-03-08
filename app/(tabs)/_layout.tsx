import { Tabs } from 'expo-router';
import NavBar from '../../components/NavBar';

export default function TabsLayout() {
	return (
		<Tabs
			tabBar={(props) => <NavBar {...props} />}
			screenOptions={{
				headerShown: false,
				animation: 'shift',
				sceneStyle: { backgroundColor: '#17141F' },
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: 'Home',
					
				}}
			/>
			<Tabs.Screen
				name="contras"
				options={{
					title: 'Contraseñas',
				}}
			/>
			<Tabs.Screen
				name="tarjetas"
				options={{
					title: 'Tarjetas',
				}}
			/>
			<Tabs.Screen
				name="docs"
				options={{
					title: 'Documentos',
				}}
			/>
		</Tabs>
	);
}
