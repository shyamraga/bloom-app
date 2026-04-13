import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Calendar, Bell, Settings, LogOut, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';

export default function ProfileScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    return (
        <ScrollView className="flex-1 bg-[#0f0a1a]">
            {/* Header */}
            <LinearGradient
                colors={['#9333ea', '#7e22ce']}
                className="px-6 pt-16 pb-8 rounded-b-3xl"
            >
                <View className="items-center">
                    <View className="w-24 h-24 rounded-full bg-white/20 items-center justify-center mb-4 border-4 border-white/30">
                        <User size={48} color="#ffffff" />
                    </View>
                    <Text className="text-white text-2xl font-bold mb-1">Sarah Johnson</Text>
                    <Text className="text-purple-200 text-base">Week 12 • Due: Aug 15, 2026</Text>
                </View>
            </LinearGradient>

            {/* Profile Info */}
            <View className="px-6 mt-6">
                <Text className="text-white text-xl font-bold mb-4">Profile Information</Text>

                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl border border-purple-500/30 overflow-hidden">
                    <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-purple-500/20">
                        <View className="flex-row items-center flex-1">
                            <Calendar size={20} color="#c084fc" />
                            <Text className="text-white text-base ml-3">Due Date</Text>
                        </View>
                        <View className="flex-row items-center">
                            <Text className="text-purple-300 text-base mr-2">Aug 15, 2026</Text>
                            <ChevronRight size={20} color="#9333ea" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between p-4">
                        <View className="flex-row items-center flex-1">
                            <User size={20} color="#c084fc" />
                            <Text className="text-white text-base ml-3">Personal Details</Text>
                        </View>
                        <ChevronRight size={20} color="#9333ea" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Settings */}
            <View className="px-6 mt-6">
                <Text className="text-white text-xl font-bold mb-4">Settings</Text>

                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl border border-purple-500/30 overflow-hidden">
                    <View className="flex-row items-center justify-between p-4 border-b border-purple-500/20">
                        <View className="flex-row items-center flex-1">
                            <Bell size={20} color="#c084fc" />
                            <Text className="text-white text-base ml-3">Notifications</Text>
                        </View>
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            trackColor={{ false: '#6b21a8', true: '#c084fc' }}
                            thumbColor={notificationsEnabled ? '#ffffff' : '#9333ea'}
                        />
                    </View>

                    <TouchableOpacity className="flex-row items-center justify-between p-4">
                        <View className="flex-row items-center flex-1">
                            <Settings size={20} color="#c084fc" />
                            <Text className="text-white text-base ml-3">App Settings</Text>
                        </View>
                        <ChevronRight size={20} color="#9333ea" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* About */}
            <View className="px-6 mt-6 mb-8">
                <View className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-2xl p-6 border border-purple-500/30">
                    <Text className="text-purple-200 text-sm font-semibold mb-2">About Bloom</Text>
                    <Text className="text-white text-base mb-1">Version 1.0.0</Text>
                    <Text className="text-purple-300 text-sm">by Purple Aura</Text>
                </View>

                <TouchableOpacity
                    className="mt-4 bg-red-900/30 rounded-2xl p-4 border border-red-500/30 flex-row items-center justify-center"
                    activeOpacity={0.7}
                >
                    <LogOut size={20} color="#ef4444" />
                    <Text className="text-red-400 text-base font-semibold ml-2">Sign Out</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
