import { router, useLocalSearchParams } from 'expo-router';
import { View, ScrollView, TouchableOpacity, Animated, StyleSheet, TextInput } from 'react-native';
import HeroBar from '../../components/HeroBar';
import {
    TickCircle,
    Refresh,
    ColorSwatch,
    ArrowDown2,
} from 'iconsax-react-nativejs';
import Texto from '../../components/Texto';
import { FadeSlideView } from '../../components/AnimatedElements';
import TarjetaCard from '../../components/TarjetaCard';
import { tarjetas } from '../../lib/data';
import { useRef, useState } from 'react';

const masterIcon = require('../../assets/icons/mastercard.png');
const visaIcon = require('../../assets/icons/visa.png');


const availableColors = [
    ['#424A60', '#1A1E26'],
    ['#5A54FF', '#2E2A8F'],
    ['#f16436', '#bd421b'],
    ['#1Ea760', '#107a43'],
    ['#227fff', '#1254b3'],

];

export default function AddTarjeta() {
    // menu desplegable de seleccionar categorias
    const [categoria, setCategoria] = useState('');
    const [isCatOpen, setIsCatOpen] = useState(false);

    const [colorIndex, setColorIndex] = useState(0);

    const [nombre, setNombre] = useState('');
    const [titular, setTitular] = useState('');
    const [numero, setNumero] = useState('');
    const [fecha, setFecha] = useState('');
    const [cvv, setCvv] = useState('');

    const categoriasUnicas = ['Visa', 'Mastercard'];

    const { id } = useLocalSearchParams<{ id: string }>();
    const tarjeta = tarjetas.find(tarjeta => tarjeta.id === id);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isFavorite, setIsFavorite] = useState(tarjeta?.favorito || false);
    const flipAnimation = useRef(new Animated.Value(0)).current;

    const handleFlip = () => {
        Animated.spring(flipAnimation, {
            toValue: isFlipped ? 0 : 1,
            useNativeDriver: true,
            friction: 8,
            tension: 10,
        }).start();
        setIsFlipped(!isFlipped);
    };

    const handleColor = () => {
        setColorIndex((prev) => (prev + 1) % availableColors.length);
    };

    const handleFavorite = () => {
        const newFavorite = !isFavorite;
        setIsFavorite(newFavorite);
        if (tarjeta) {
            tarjeta.favorito = newFavorite;
        }
    };

    const frontInterpolate = flipAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    const backInterpolate = flipAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ['180deg', '360deg'],
    });

    const frontAnimatedStyle = {
        transform: [{ rotateY: frontInterpolate }],
    };

    const backAnimatedStyle = {
        transform: [{ rotateY: backInterpolate }],
    };

    return (
        <View className="flex-1">
            <HeroBar
                title="Nueva Tarjeta"
                rightIcon={<TickCircle color="white" size={20} />}
                onRightPress={() => router.back()}
            />
            <ScrollView>
                {/* tarjeta */}
                <View className="flex mx-5">
                    {/* Front of card */}
                    <Animated.View
                        style={[
                            styles.cardContainer,
                            frontAnimatedStyle,
                            { backfaceVisibility: 'hidden', position: 'absolute' },
                        ]}
                    >
                        <TarjetaCard
                            numero={numero || '**** **** **** ****'}
                            Icon={
                                categoria === 'Visa' ? visaIcon :
                                    categoria === 'Mastercard' ? masterIcon :
                                        require('../../assets/icons/default.png')
                            }
                            name={nombre || '******'}
                            fecha={fecha || '--/--'}
                            colors={availableColors[colorIndex] as unknown as readonly [string, string, ...string[]]}
                            variant="front"
                        />
                    </Animated.View>

                    {/* Back of card */}
                    <Animated.View
                        style={[
                            styles.cardContainer,
                            backAnimatedStyle,
                            { backfaceVisibility: 'hidden' },
                        ]}
                    >
                        <TarjetaCard
                            titular={titular || '****** ******'}
                            Icon={
                                categoria === 'Visa' ? visaIcon :
                                    categoria === 'Mastercard' ? masterIcon :
                                        require('../../assets/icons/default.png')
                            }
                            name={nombre || '******'}
                            cvv={cvv || '---'}
                            colors={availableColors[colorIndex] as unknown as readonly [string, string, ...string[]]}
                            variant="back"
                        />
                    </Animated.View>
                </View>

                {/* botones */}
                <View className="bg-card my-4 rounded-full p-1 flex flex-row gap-2 mx-auto justify-center border border-border">
                    {/* flip */}
                    <TouchableOpacity
                        className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
                        activeOpacity={0.6}
                        onPress={handleFlip}
                    >
                        <Refresh color="white" size={20} />
                    </TouchableOpacity>

                    {/* cambiar de color */}
                    <TouchableOpacity
                        className="bg-trans rounded-full h-boton w-boton items-center justify-center border border-border"
                        activeOpacity={0.6}
                        onPress={handleColor}
                    >
                        <ColorSwatch color="white" size={20} />
                    </TouchableOpacity>


                </View>

                {/* formulario */}
                <FadeSlideView>
                    <View className="flex mx-5 gap-6">
                        <TouchableOpacity
                            onPress={() => setIsCatOpen(!isCatOpen)}
                            activeOpacity={0.7}
                            className="bg-card rounded-rounded2 h-[5.5rem] px-5 border border-border flex-row items-center justify-between"
                        >
                            <Texto className={`mx-2 flex-1 ${categoria ? 'text-primario' : 'text-segundario'} text-h3`}>
                                {categoria || "Seleccionar Categoría"}
                            </Texto>
                            <View className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
                                <ArrowDown2 color="white" size={16} />
                            </View>
                        </TouchableOpacity>

                        {/* Menu desplegable de categoria */}
                        {isCatOpen && (
                            <FadeSlideView>
                                <View className=" rounded-rounded2 bg-card border border-border overflow-hidden">
                                    {categoriasUnicas.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            onPress={() => {
                                                setCategoria(item);
                                                setIsCatOpen(false);
                                            }}
                                            className=" p-8"
                                        >
                                            <Texto className=" text-primario text-h3">{item}</Texto>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </FadeSlideView>

                        )}

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Nombre de Tarjeta"
                                value={nombre}
                                onChangeText={setNombre}
                                placeholderTextColor="#696873"
                            />

                        </View>
                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Titular"
                                value={titular}
                                onChangeText={setTitular}
                                placeholderTextColor="#696873"
                            />

                        </View>

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Numero de Tarjeta"
                                value={numero}
                                onChangeText={setNumero}
                                placeholderTextColor="#696873"
                            />

                        </View>
                        <View className="flex-row gap-6">
                            <View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                                <TextInput
                                    className="text-primario text-h3 mx-2 flex-1 h-full"
                                    placeholder="Fecha"
                                    value={fecha}
                                    onChangeText={setFecha}
                                    placeholderTextColor="#696873"
                                />

                            </View>
                            <View className="flex-1 bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                                <TextInput
                                    className="text-primario text-h3 mx-2 flex-1 h-full"
                                    placeholder="Cvv"
                                    value={cvv}
                                    onChangeText={setCvv}
                                    placeholderTextColor="#696873"
                                />

                            </View>
                        </View>
                    </View>
                </FadeSlideView>
            </ScrollView>

        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        width: '100%',
    },
});
