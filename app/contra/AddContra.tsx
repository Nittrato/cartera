import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import {
    TickCircle,
    ArrowDown2,
} from 'iconsax-react-nativejs';
import { FadeSlideView } from '../../components/AnimatedElements';
import HeroBar from '../../components/HeroBar';
import { contras } from '../../lib/data';


export default function AddContra() {
    // parametros para poder usar conta.id
    const { id } = useLocalSearchParams<{ id: string }>();
    const contra = contras.find(contra => contra.id === id);

    // seleccionar categorias
    const [categoria, setCategoria] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const categoriasUnicas = Array.from(new Set(contras.map(c => c.categoria)));


    return (
        <View className="flex-1 bg-fondo">
            {/* Hero Section */}
            <HeroBar
                title="Nueva Contraseña"
                rightIcon={<TickCircle color="white" size={20} />}
                onRightPress={() => router.back()}
            />

            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                {/* icon */}
                <View className="flex h-60 justify-center items-center">
                    <TouchableOpacity
                        onPress={() => router.back()}

                        className="flex h-[7rem] w-[7rem] bg-card border border-border rounded-[3rem] items-center justify-center"
                    >
                        <Image
                            source={require("../../assets/icons/default.png")}
                            // source={require(../../assets/icon.png')}
                            style={{ width: 40, height: 40 }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                <FadeSlideView>
                    <View className="flex mx-5 mt-16 gap-6">

                        <View className="bg-card rounded-rounded2 h-[5.5rem] px-5 border  border-border  flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Categoría"
                                placeholderTextColor="#696873"
                                value={categoria}
                                onChangeText={setCategoria}
                            />
                            <TouchableOpacity
                                onPress={() => setIsOpen(!isOpen)}
                                className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
                                <ArrowDown2 color="white" size={16} />
                            </TouchableOpacity>
                        </View>

                        {isOpen && (
                            <View className=" rounded-rounded2 bg-card border border-border overflow-hidden">
                                {categoriasUnicas.map((item, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => {
                                            setCategoria(item);
                                            setIsOpen(false);
                                        }}
                                        className=" p-8"
                                    >
                                        <Texto className=" text-primario text-h3">{item}</Texto>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Nombre"
                                placeholderTextColor="#696873"
                            />
                        </View>

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Email / Usuario"
                                placeholderTextColor="#696873"
                            />
                        </View>

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Contraseña"
                                placeholderTextColor="#696873"
                            />
                        </View>

                    </View>
                </FadeSlideView>
            </ScrollView>
        </View>
    );
}