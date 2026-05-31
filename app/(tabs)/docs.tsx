import { View, ScrollView } from 'react-native';
import Texto from '../../template/Texto';
import HeroBar from '../../template/HeroBar';
import { Add, Note1 } from 'iconsax-react-nativejs';
import { router } from 'expo-router';
import { documentos } from '../../lib/data';
import { ScaleButton } from '../../template/AnimatedElements';

export default function Docs() {
	return (
		<View className="flex-1">
			<HeroBar
				title="Documentos"
				rightIcon={<Add color="white" size={20} />}
				onRightPress={() => router.back()}
			/>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 100 }}
				showsVerticalScrollIndicator={false}
			>
				<Texto className="text-segundario text-h3 mx-screen my-screen">
					Personales
				</Texto>
				<View className="flex px-screen flex-row flex-wrap gap-5 justify-self-auto">
					{/* Personales */}
					{documentos
						.filter(doc => doc.categoria === 'Personal')
						.map(documento => (
							<ScaleButton key={documento.id}>
								<View className="flex flex-col justify-between bg-card border-border p-5 w-52 h-36 border rounded-rounded2">
									<Texto className="text-primario text-h3">
										{documento.name}
									</Texto>
									<View className="flex flex-row justify-between items-center">
										<Texto className="text-h1 text-primario">
											1
										</Texto>
										<View
											className={`boton ${documento.importante ? 'bg-color' : 'bg-trans'}`}
										>
											<Note1
												color="white"
												variant="Bold"
												size={20}
											/>
										</View>
									</View>
								</View>
							</ScaleButton>
						))}
				</View>

				<Texto className="text-segundario text-h3 mx-screen my-screen">
					Trabajo
				</Texto>
				<View className="flex px-screen flex-row flex-wrap gap-5 justify-self-auto">
					{/* Trabajo */}
					{documentos
						.filter(doc => doc.categoria === 'Trabajo')
						.map(documento => (
							<ScaleButton key={documento.id}>
								<View className="flex flex-col justify-between bg-card border-border p-5 w-52 h-36 border rounded-rounded2">
									<Texto className="text-primario text-h3">
										{documento.name}
									</Texto>
									<View className="flex flex-row justify-between items-center">
										<Texto className="text-primario text-h1">
											1
										</Texto>
										<View
											className={`boton ${documento.importante ? 'bg-color' : 'bg-trans'} `}
										>
											<Note1
												color="white"
												variant="Bold"
												size={20}
											/>
										</View>
									</View>
								</View>
							</ScaleButton>
						))}
				</View>
			</ScrollView>
		</View>
	);
}
