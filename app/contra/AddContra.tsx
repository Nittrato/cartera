import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import Texto from '../../components/Texto';
import {
    TickCircle,
    ArrowDown2,
} from 'iconsax-react-nativejs';
import { FadeSlideView } from '../../components/AnimatedElements';
import { contras } from '../../lib/data';
import HeroBar from '../../components/HeroBar';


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

// enlaze de iconos con colores
const availableIcons = [
    { icon: googleIcon, color: '#4285F4' },
    { icon: facebookIcon, color: '#0866ff' },
    { icon: discordIcon, color: '#5865F2' },
    { icon: spotifyIcon, color: '#1ED760' },
    { icon: twitchIcon, color: '#9146ff' },
    { icon: steamIcon, color: '#009ee3' },
    { icon: mercadoIcon, color: '#009ee3' },
    { icon: curseforgeIcon, color: '#f16436' },
    { icon: defenderIcon, color: '#143de0' },
    { icon: protonmailIcon, color: '#6d4aff' },
    { icon: wifiIcon, color: '#38B9FF' },
    { icon: idcardIcon, color: '#424A60' },
];


export default function AddContra() {
    // parametros para poder usar conta.id
    const { id } = useLocalSearchParams<{ id: string }>();
    // const contra = contras.find(contra => contra.id === id); // No se usa en AddContra

    // Estado para el ícono seleccionado
    const [selectedItem, setSelectedItem] = useState({
        icon: require("../../assets/icons/default.png"),
        color: "#5865F2"
    });

    // menu desplegable de icon
    const [isIconOpen, setIsIconOpen] = useState(false);

    // menu desplegable de seleccionar categorias
    const [categoria, setCategoria] = useState('');
    const [isCatOpen, setIsCatOpen] = useState(false);

    // Estados para controlar los inputs
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSave = () => {
        const maxId = contras.reduce((max, c) => Math.max(max, parseInt(c.id)), 0);
        const nextId = (maxId + 1).toString();

        const newContra = {
            id: nextId,
            name: nombre || 'Nueva Contraseña',
            Icon: selectedItem.icon,
            color: selectedItem.color,
            categoria: categoria || 'Personal',
            email: email,
            password: password,
        };

        contras.push(newContra);
        router.replace('/contras'); // Navega directamente a la pestaña de contraseñas
    };

    const categoriasUnicas = ['Personal', 'Trabajo', 'Entretenimiento'];


    return (
        <View className="flex-1 bg-fondo">
            {/* Hero Section */}
            <HeroBar
                title="Nueva Contraseña"
                rightIcon={<TickCircle color="white" size={20} />}
                onRightPress={handleSave}
            />



            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            >
                {/* icon */}
                <View className="flex h-60 justify-center items-center">
                    <TouchableOpacity
                        onPress={() => setIsIconOpen(!isIconOpen)}
                        style={{
                            backgroundColor: `${selectedItem.color}30`,
                            shadowColor: selectedItem.color,
                            shadowOpacity: 0.3,
                            shadowRadius: 70,

                            elevation: 50,
                        }}
                        className="flex h-[7rem] w-[7rem] rounded-[3rem] items-center justify-center"
                    >
                        <Image
                            source={selectedItem.icon}
                            style={{ width: 40, height: 40 }}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                {/* Menu desplegable de iconos */}
                {isIconOpen && (
                    <FadeSlideView>
                        <View className="flex-row flex-wrap mx-5 p-5 justify-between gap-y-5 rounded-rounded2 bg-card border border-border">

                            {availableIcons.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => {
                                        setSelectedItem(item);
                                        setIsIconOpen(false);
                                    }}
                                    className="h-[5.4rem] w-[5.4rem] rounded-rounded2 bg-trans border border-trans items-center justify-center"
                                >
                                    <Image source={item.icon} style={{ width: 28, height: 28 }} resizeMode="contain" />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </FadeSlideView>

                )}




                {/* Inputs */}
                <FadeSlideView>
                    <View className="flex mx-5 mt-16 gap-6">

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
                                placeholder="Nombre"
                                placeholderTextColor="#696873"
                                value={nombre}
                                onChangeText={setNombre}
                            />
                        </View>

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Email / Usuario"
                                placeholderTextColor="#696873"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>

                        <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-5 flex-row items-center justify-between">
                            <TextInput
                                className="text-primario text-h3 mx-2 flex-1 h-full"
                                placeholder="Contraseña"
                                placeholderTextColor="#696873"
                                value={password}
                                onChangeText={setPassword}
                            />
                        </View>

                    </View>
                </FadeSlideView>
            </ScrollView>
        </View>
    );
}