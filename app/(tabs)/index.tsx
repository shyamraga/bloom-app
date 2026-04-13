import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Baby, Calendar, TrendingUp, Sparkles } from 'lucide-react-native';
import { useState, useEffect } from 'react';

export default function HomeScreen() {
    const [weekNumber, setWeekNumber] = useState(12);
    const [daysToGo, setDaysToGo] = useState(196);
    const [babySize, setBabySize] = useState({ name: 'Lime', emoji: '🍋' });

    // Mock pregnancy data - in production, this would come from user profile
    useEffect(() => {
        // Calculate based on due date
        // For now using mock data
    }, []);

    return (
        <ScrollView className="flex-1 bg-[#0f0a1a]">
            {/* Header Gradient */}
            <LinearGradient
                colors={['#9333ea', '#7e22ce']}
                className="px-6 pt-16 pb-8 rounded-b-3xl"
            >
                <Text className="text-white/80 text-lg mb-2">Welcome back,</Text>
                <Text className="text-white text-3xl font-bold mb-6">Sarah</Text>

                {/* Week Progress Card */}
                <View className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <View className="flex-row justify-between items-center mb-4">
                        <View>
                            <Text className="text-white/80 text-sm mb-1">You're in</Text>
                            <Text className="text-white text-4xl font-bold">Week {weekNumber}</Text>
                        </View>
                        <Baby size={60} color="#ffffff" strokeWidth={1.5} />
                    </View>

                    <View className="h-2 bg-white/20 rounded-full overflow-hidden mb-2">
                        <View
                            className="h-full bg-gradient-to-r from-purple-300 to-purple-100 rounded-full"
                            style={{ width: `${(weekNumber / 40) * 100}%` }}
                        />
                    </View>

                    <Text className="text-white/70 text-sm">
                        {daysToGo} days to go • {40 - weekNumber} weeks remaining
                    </Text>
                </View>
            </LinearGradient>

            {/* Baby Size Card */}
            <View className="px-6 mt-6">
                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl p-6 border border-purple-500/30">
                    <View className="flex-row items-center mb-3">
                        <Sparkles size={20} color="#c084fc" />
                        <Text className="text-purple-200 text-sm font-semibold ml-2">Baby's Size</Text>
                    </View>

                    <Text className="text-6xl mb-2">{babySize.emoji}</Text>
                    <Text className="text-white text-2xl font-bold mb-1">Size of a {babySize.name}</Text>
                    <Text className="text-purple-300 text-sm">
                        Your baby is growing beautifully!
                    </Text>
                </View>
            </View>

            {/* AI Daily Tip */}
            <View className="px-6 mt-6">
                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl p-6 border border-purple-500/30">
                    <View className="flex-row items-center mb-3">
                        <Sparkles size={20} color="#c084fc" />
                        <Text className="text-purple-200 text-sm font-semibold ml-2">AI Tip of the Day</Text>
                    </View>

                    <Text className="text-white text-base leading-6">
                        Stay hydrated! Aim for 8-10 glasses of water daily. It helps with amniotic fluid levels and reduces swelling.
                    </Text>
                </View>
            </View>

            {/* Quick Actions */}
            <View className="px-6 mt-6 mb-8">
                <Text className="text-white text-xl font-bold mb-4">Quick Actions</Text>

                <View className="flex-row justify-between">
                    <TouchableOpacity className="flex-1 bg-purple-900/40 rounded-xl p-4 mr-2 border border-purple-500/30">
                        <Calendar size={24} color="#c084fc" />
                        <Text className="text-white text-sm font-semibold mt-2">Appointments</Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-1 bg-purple-900/40 rounded-xl p-4 ml-2 border border-purple-500/30">
                        <TrendingUp size={24} color="#c084fc" />
                        <Text className="text-white text-sm font-semibold mt-2">Track Weight</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}
