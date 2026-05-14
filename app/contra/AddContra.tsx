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


const googleIcon = require('../../assets/icons/google.png');
const facebookIcon = require('../../assets/icons/facebook.png');
const discordIcon = require('../../assets/icons/discord.png');
const spotifyIcon = require('../../assets/icons/spotify.png');
const twitchIcon = require('../../assets/icons/twitch.png');
const steamIcon = require('../../assets/icons/steam.png');
const mercadoIcon = require('../../assets/icons/mercado.png');
const curseforgeIcon = require('../../assets/icons/curseforge-dark.png');
const defenderIcon = require('../../assets/icons/defender.png');
const protonmailIcon = require('../../assets/icons/protonmail.png');
const wifiIcon = require('../../assets/icons/wifi.png');
const idcardIcon = require('../../assets/icons/id-card.png');

const availableIcons = [
    googleIcon,
    facebookIcon,
    discordIcon,
    spotifyIcon,
    twitchIcon,
    steamIcon,
    mercadoIcon,
    curseforgeIcon,
    defenderIcon,
    protonmailIcon,
    wifiIcon,
    idcardIcon,
];


export default function AddContra() {
    // parametros para poder usar conta.id
    const { id } = useLocalSearchParams<{ id: string }>();
    const contra = contras.find(contra => contra.id === id);

    // Estado para el ícono seleccionado
    const [selectedIcon, setSelectedIcon] = useState(require("../../assets/icons/default.png"));

    // menu desplegable de icon
    const [isIconOpen, setIsIconOpen] = useState(false);

    // menu desplegable de seleccionar categorias
    const [categoria, setCategoria] = useState('');
    const [isCatOpen, setIsCatOpen] = useState(false);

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
                        onPress={() => setIsIconOpen(!isIconOpen)}
                        className="flex h-[7rem] w-[7rem] bg-card border border-border rounded-[3rem] items-center justify-center"
                    >
                        <Image
                            source={selectedIcon}
                            style={{ width: 40, height: 40 }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                {/* Menu desplegable de iconos */}
                {isIconOpen && (
                    <FadeSlideView>
                        <View className="flex-row flex-wrap mx-5 p-5 justify-between gap-y-5 rounded-rounded2 bg-card border border-border">

                            {availableIcons.map((icon, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => {
                                        setSelectedIcon(icon);
                                        setIsIconOpen(false);
                                    }}
                                    className="h-[5.4rem] w-[5.4rem] rounded-rounded2 bg-trans border border-trans items-center justify-center"
                                >
                                    <Image source={icon} style={{ width: 28, height: 28 }} resizeMode="contain" />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </FadeSlideView>

                )}




                {/* Inputs */}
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
                                onPress={() => setIsCatOpen(!isCatOpen)}
                                className="bg-trans w-[3rem] h-[3rem] border border-trans rounded-[1.2rem] items-center justify-center">
                                <ArrowDown2 color="white" size={16} />
                            </TouchableOpacity>
                        </View>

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
                                            <Texto className=" text-segundario text-h3">{item}</Texto>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </FadeSlideView>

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