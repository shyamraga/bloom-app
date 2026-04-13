import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { Activity, Plus, History, ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

interface KickRecord {
    id: string;
    count: number;
    timestamp: Date;
    duration: number; // in minutes
}

export default function KickCounterScreen() {
    const router = useRouter();
    const [kickCount, setKickCount] = useState(0);
    const [isTracking, setIsTracking] = useState(false);
    const [startTime, setStartTime] = useState<Date | null>(null);
    const [history, setHistory] = useState<KickRecord[]>([]);

    const handleKick = () => {
        if (!isTracking) {
            setIsTracking(true);
            setStartTime(new Date());
            setKickCount(1);
        } else {
            setKickCount(prev => prev + 1);
        }
    };

    const handleReset = () => {
        if (isTracking && startTime) {
            const duration = Math.floor((new Date().getTime() - startTime.getTime()) / 60000);
            const record: KickRecord = {
                id: Date.now().toString(),
                count: kickCount,
                timestamp: new Date(),
                duration,
            };
            setHistory(prev => [record, ...prev]);
        }
        setKickCount(0);
        setIsTracking(false);
        setStartTime(null);
    };

    const getElapsedTime = () => {
        if (!startTime) return '0:00';
        const elapsed = Math.floor((new Date().getTime() - startTime.getTime()) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <View className="flex-1 bg-[#0f0a1a]">
            {/* Header */}
            <LinearGradient
                colors={['#9333ea', '#7e22ce']}
                className="px-6 pt-16 pb-6 rounded-b-3xl"
            >
                <View className="flex-row items-center mb-4">
                    <TouchableOpacity onPress={() => router.back()} className="mr-4">
                        <ChevronLeft size={28} color="#ffffff" />
                    </TouchableOpacity>
                    <View className="flex-1">
                        <Text className="text-white text-2xl font-bold">Kick Counter</Text>
                        <Text className="text-purple-200 text-sm">Track baby movements</Text>
                    </View>
                </View>
            </LinearGradient>

            <ScrollView className="flex-1 px-6 pt-6">
                {/* Counter Display */}
                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-3xl p-8 mb-6 border border-purple-500/30 items-center">
                    <Activity size={40} color="#c084fc" />
                    <Text className="text-purple-300 text-lg mt-4 mb-2">Kicks Counted</Text>
                    <Text className="text-white text-7xl font-bold mb-4">{kickCount}</Text>

                    {isTracking && (
                        <View className="bg-purple-500/20 rounded-full px-6 py-2">
                            <Text className="text-purple-200 text-lg font-semibold">
                                {getElapsedTime()}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Action Buttons */}
                <View className="mb-6">
                    <TouchableOpacity
                        onPress={handleKick}
                        className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-2xl p-6 mb-4 shadow-lg"
                        activeOpacity={0.8}
                    >
                        <View className="flex-row items-center justify-center">
                            <Plus size={28} color="#ffffff" />
                            <Text className="text-white text-xl font-bold ml-2">
                                {isTracking ? 'Count Kick' : 'Start Tracking'}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {isTracking && (
                        <TouchableOpacity
                            onPress={handleReset}
                            className="bg-purple-900/40 rounded-2xl p-4 border border-purple-500/30"
                            activeOpacity={0.8}
                        >
                            <Text className="text-purple-300 text-lg font-semibold text-center">
                                Save & Reset
                            </Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Info Card */}
                <View className="bg-purple-900/30 rounded-2xl p-4 mb-6 border border-purple-500/20">
                    <Text className="text-purple-200 text-sm font-semibold mb-2">💡 Tip</Text>
                    <Text className="text-purple-300 text-sm leading-5">
                        You should feel at least 10 movements within 2 hours. Count during your baby's active times, usually after meals.
                    </Text>
                </View>

                {/* History */}
                {history.length > 0 && (
                    <View className="mb-8">
                        <View className="flex-row items-center mb-4">
                            <History size={20} color="#c084fc" />
                            <Text className="text-white text-xl font-bold ml-2">Recent Sessions</Text>
                        </View>

                        {history.slice(0, 5).map((record) => (
                            <View
                                key={record.id}
                                className="bg-purple-900/30 rounded-xl p-4 mb-3 border border-purple-500/20"
                            >
                                <View className="flex-row justify-between items-center">
                                    <View>
                                        <Text className="text-white text-lg font-bold">{record.count} kicks</Text>
                                        <Text className="text-purple-300 text-sm">
                                            {record.duration} minutes
                                        </Text>
                                    </View>
                                    <Text className="text-purple-400 text-sm">
                                        {record.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
