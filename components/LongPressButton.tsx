import React, { useRef } from 'react';
import { TouchableOpacity, Animated } from 'react-native';

interface LongPressButtonProps {
    onComplete: () => void;
    duration?: number;
    children: React.ReactNode;
    className?: string;
    activeColor?: string;
}

export default function LongPressButton({
    onComplete,
    duration = 3000,
    children,
    className,
    activeColor = 'rgba(239, 68, 68, 0.3)', // Color de carga (rojo con opacidad por defecto)
}: LongPressButtonProps) {
    const progress = useRef(new Animated.Value(0)).current;

    const handlePressIn = () => {
        Animated.timing(progress, {
            toValue: 1,
            duration: duration,
            useNativeDriver: false, // Animamos el ancho, por lo que no podemos usar native driver
        }).start(({ finished }) => {
            if (finished) {
                onComplete();
                progress.setValue(0);
            }
        });
    };

    const handlePressOut = () => {
        // Si el usuario suelta antes, reiniciamos la animación suavemente
        Animated.spring(progress, {
            toValue: 0,
            useNativeDriver: false,
            friction: 8,
            tension: 40,
        }).start();
    };

    const width = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            className={`relative overflow-hidden ${className}`}
        >
            <Animated.View
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: width,
                    backgroundColor: activeColor,
                }}
            />
            {children}
        </TouchableOpacity>
    );
}