import { useState } from 'react';
import { View, TouchableOpacity, Image, TextInput } from 'react-native';
import Texto from '../components/Texto';
import { router } from 'expo-router';
import { TickCircle, User, Personalcard } from 'iconsax-react-nativejs';
import { perfil } from '../lib/data';

const shieldIcon = require('../assets/shield.png');

export default function Login() {
    const [nombre, setNombre] = useState(perfil.nombre);
    const [dni, setDni] = useState(perfil.dni);

    const handleLogin = () => {
        // Actualizamos los datos del objeto perfil global
        perfil.nombre = nombre;
        perfil.dni = dni;

        router.replace('/(tabs)/home');
    };

    return (
        <View className="flex-1 mx-6 flex-col gap-6 justify-center items-center">
            <View className='py-20'>
                <View
                    style={{
                        backgroundColor: '#5A54FF00',
                        shadowColor: '#5A54FF',
                        shadowOpacity: 0.3,
                        shadowRadius: 70,
                        elevation: 50,
                        borderRadius: 100,
                    }}
                >
                    <Image source={shieldIcon}
                        style={{ width: 200, height: 200 }}
                        resizeMode="contain"
                    />
                </View>
            </View>
            <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-8 gap-2 flex-row items-center justify-between">
                <User color='white' size={20} variant='Bold' />
                <TextInput
                    className="font-sans text-primario text-h3 mx-2 flex-1 h-full"
                    placeholder="Nombre"
                    placeholderTextColor="#696873"
                    value={nombre}
                    onChangeText={setNombre}
                />
            </View>
            <View className="bg-card rounded-rounded2 border border-border h-[5.5rem] px-8 gap-2 flex-row items-center justify-between">
                <Personalcard color='white' size={20} variant='Bold' />
                <TextInput
                    className="font-sans text-primario text-h3 mx-2 flex-1 h-full"
                    placeholder="Numero de DNI"
                    placeholderTextColor="#696873"
                    value={dni}
                    onChangeText={setDni}
                />
            </View>
            <View className='flex justify-center items-center my-4'>
                <TouchableOpacity
                    onPress={handleLogin}
                    className="bg-color flex-row gap-3 h-alto2 w-fit px-12 rounded-[3rem] items-center justify-center border border-border"
                >
                    <Texto className="text-primario text-h3">
                        Entrar
                    </Texto>
                    <TickCircle color="white" size={20} variant='Bold' />
                </TouchableOpacity>
            </View>
        </View>
    );
}