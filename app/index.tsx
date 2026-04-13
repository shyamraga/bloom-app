import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart } from 'lucide-react-native';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-[#0f0a1a]">
            <LinearGradient
                colors={['#9333ea', '#c084fc', '#e9d5ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="flex-1 justify-center items-center px-6"
            >
                {/* Logo/Icon */}
                <View className="mb-8 bg-white/20 rounded-full p-8 backdrop-blur-xl">
                    <Heart size={80} color="#ffffff" fill="#ffffff" />
                </View>

                {/* Title */}
                <Text className="text-5xl font-bold text-white text-center mb-4">
                    Bloom
                </Text>
                <Text className="text-xl text-white/90 text-center mb-2">
                    by Purple Aura
                </Text>

                {/* Subtitle */}
                <Text className="text-lg text-white/80 text-center mb-12 px-8">
                    Your AI-powered companion through pregnancy
                </Text>

                {/* CTA Button */}
                <TouchableOpacity
                    onPress={() => router.push('/(tabs)')}
                    className="bg-white rounded-full px-12 py-4 shadow-xl"
                    activeOpacity={0.8}
                >
                    <Text className="text-purple-600 text-lg font-semibold">
                        Get Started
                    </Text>
                </TouchableOpacity>

                {/* Footer */}
                <Text className="text-white/60 text-sm text-center mt-12">
                    Track • Connect • Thrive
                </Text>
            </LinearGradient>
        </View>
    );
}
