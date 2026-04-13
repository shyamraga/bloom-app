import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Activity, Heart, Scale, Droplet, Timer, TrendingUp } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const tools = [
    {
        id: 'kick-counter',
        title: 'Kick Counter',
        description: 'Track baby movements',
        icon: Activity,
        color: '#c084fc',
        route: '/tools/kick-counter',
    },
    {
        id: 'contraction-timer',
        title: 'Contraction Timer',
        description: 'Time contractions',
        icon: Timer,
        color: '#a855f7',
        route: '/tools/contraction-timer',
    },
    {
        id: 'weight-tracker',
        title: 'Weight Tracker',
        description: 'Monitor your weight',
        icon: Scale,
        color: '#9333ea',
        route: '/tools/weight-tracker',
    },
    {
        id: 'hydration',
        title: 'Water Tracker',
        description: 'Stay hydrated',
        icon: Droplet,
        color: '#7e22ce',
        route: '/tools/hydration',
    },
    {
        id: 'mood-tracker',
        title: 'Mood Tracker',
        description: 'Log your feelings',
        icon: Heart,
        color: '#c084fc',
        route: '/tools/mood-tracker',
    },
    {
        id: 'growth-chart',
        title: 'Growth Chart',
        description: 'View progress charts',
        icon: TrendingUp,
        color: '#a855f7',
        route: '/tools/growth-chart',
    },
];

export default function ToolsScreen() {
    const router = useRouter();

    return (
        <ScrollView className="flex-1 bg-[#0f0a1a]">
            <View className="px-6 pt-16 pb-8">
                <Text className="text-white text-3xl font-bold mb-2">Tools</Text>
                <Text className="text-purple-300 text-base">
                    Track your pregnancy journey
                </Text>
            </View>

            <View className="px-6 pb-8">
                {tools.map((tool, index) => {
                    const Icon = tool.icon;
                    return (
                        <TouchableOpacity
                            key={tool.id}
                            className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl p-6 mb-4 border border-purple-500/30"
                            activeOpacity={0.7}
                            onPress={() => {
                                // Navigation will be implemented when individual tool screens are created
                                console.log(`Navigate to ${tool.route}`);
                            }}
                        >
                            <View className="flex-row items-center">
                                <View
                                    className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                                    style={{ backgroundColor: `${tool.color}30` }}
                                >
                                    <Icon size={28} color={tool.color} />
                                </View>

                                <View className="flex-1">
                                    <Text className="text-white text-lg font-bold mb-1">
                                        {tool.title}
                                    </Text>
                                    <Text className="text-purple-300 text-sm">
                                        {tool.description}
                                    </Text>
                                </View>

                                <View className="w-8 h-8 rounded-full bg-purple-500/20 items-center justify-center">
                                    <Text className="text-purple-300 text-lg">›</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </ScrollView>
    );
}
