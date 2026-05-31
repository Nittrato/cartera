import { View, ScrollView, TouchableOpacity } from 'react-native';
import Texto from '../../components/Texto';
import { perfil, contras, tarjetas, documentos } from '../../lib/data';
import ContrasList from '../../components/ContrasList';
import TarjetaCard from '../../components/TarjetaCard';
import { router } from 'expo-router';
import { ScaleButton, FadeSlideView } from '../../components/AnimatedElements';
import {
    UserOctagon, Note1
} from 'iconsax-react-nativejs';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export default function Home() {
    const nombre = perfil.nombre;
    const dni = perfil.dni;

    const [favoriteCards, setFavoriteCards] = useState(tarjetas.filter(tarjeta => tarjeta.favorito));
    const [recentContras, setRecentContras] = useState(contras.slice(-5));

    useFocusEffect(
        useCallback(() => {
            setFavoriteCards(tarjetas.filter(tarjeta => tarjeta.favorito));
            setRecentContras(contras.slice(-5));
        }, [])
    );

    return (
        <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
        >
            <View className="flex flex-col mx-screen mt-12">
                <Texto className="text-segundario text-h3">
                    Bienvenido de nuevo👏
                </Texto>
                <Texto className="text-primario text-[2rem]">
                    Bienvenido {nombre}
                </Texto>
            </View>


            <View className='flex mx-screen my-10 flex-row justify-between'>
                <View className='flex flex-col justify-between bg-card p-5 w-[14.5rem] h-40 border border-border rounded-rounded2 z-50'>
                    <Texto className='text-primario text-h3'>Documentos</Texto>
                    <View className='flex flex-row justify-between items-center'>
                        <Texto className='text-primario text-h1'>{documentos.length}</Texto>
                        <View className='w-ancho h-alto bg-trans border border-trans rounded-rounded items-center justify-center'>
                            <Note1 color='white' variant='Bold' size={20} />
                        </View>
                    </View>
                </View>
                <TouchableOpacity onPress={() => router.push('/')} className='bg-color flex flex-col gap-2 w-[14.5rem] h-40 justify-center items-center rounded-rounded2 absolute right-0 top-8'>

                    <UserOctagon color='white' variant='Bold' size={40} />
                    <Texto className='text-primario text-h2 font-pixel'>{dni}</Texto>
                </TouchableOpacity>
            </View>

            <ScrollView
                className="flex-1"
                showsHorizontalScrollIndicator={false}
                horizontal
            >
                <FadeSlideView>
                    <View className="flex-1 flex-row py-6">
                        {favoriteCards.map(tarjeta => (
                            <ScaleButton
                                key={tarjeta.id}
                                onPress={() =>
                                    router.push(`/tarjeta/${tarjeta.id}`)
                                }
                                className='w-screen px-screen'
                            >
                                <TarjetaCard
                                    numero={tarjeta.numero}
                                    Icon={tarjeta.Icon}
                                    name={tarjeta.name}
                                    fecha={tarjeta.fecha}
                                    colors={tarjeta.colors}
                                    variant="front"
                                />
                            </ScaleButton>
                        ))}
                    </View>
                </FadeSlideView>
            </ScrollView>

            <View className="flex flex-col">
                <Texto className="text-segundario text-h3 mx-screen">Reciente</Texto>
                <ContrasList filteredContras={recentContras} />
            </View>
        </ScrollView>
    );
}