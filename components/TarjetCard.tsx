import { View } from 'react-native';
import Texto from './Texto';

export default function ContraCard() {
	return (
		<View className="flex items-center justify-center h-screen">
			<Texto className="text-primario text-h2">Documentos</Texto>
		</View>
	);
}
