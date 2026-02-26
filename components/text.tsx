import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Profile = () => {
    return (
        <View className="bg-primary flex-1">
            <Image 
                source={images.bg}
                className="absolute w-full z-0"
            />
            <ScrollView 
                className="flex-1 px-5" 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
            >
                {/* Header */}
                <View className="mt-10 mb-8 items-center">
                    <Text className="text-white font-bold text-2xl">My Profile</Text>
                </View>

                {/* Profile Card */}
                <View className="bg-dark-100 rounded-xl p-6 mb-6">
                    {/* Avatar */}
                    <View className="items-center mb-6">
                        <View className="bg-accent rounded-full p-4 mb-4">
                            <Image 
                                source={icons.person}
                                className="size-12"
                                tintColor="#fff"
                            />
                        </View>
                        <Text className="text-white font-bold text-xl">John Doe</Text>
                        <Text className="text-light-200 text-sm mt-1">Movie Enthusiast</Text>
                    </View>

                    {/* Stats */}
                    <View className="flex-row justify-around mb-6 bg-primary rounded-lg py-4">
                        <View className="items-center">
                            <Text className="text-accent font-bold text-lg">247</Text>
                            <Text className="text-light-200 text-xs mt-1">Movies Watched</Text>
                        </View>
                        <View className="items-center">
                            <Text className="text-accent font-bold text-lg">52</Text>
                            <Text className="text-light-200 text-xs mt-1">Favorites</Text>
                        </View>
                        <View className="items-center">
                            <Text className="text-accent font-bold text-lg">8.5</Text>
                            <Text className="text-light-200 text-xs mt-1">Avg Rating</Text>
                        </View>
                    </View>

                    {/* Bio */}
                    <Text className="text-light-100 text-sm leading-6 text-center">
                        Passionate about cinema and discovering hidden gems. Always up for movie recommendations!
                    </Text>
                </View>

                {/* Settings Section */}
                <Text className="text-white font-bold text-lg mb-3">Settings</Text>

                {/* Settings Items */}
                <TouchableOpacity className="bg-dark-100 rounded-lg px-4 py-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3">
                        <Image 
                            source={icons.person}
                            className="size-5"
                            tintColor="#fff"
                        />
                        <Text className="text-white font-semibold">Edit Profile</Text>
                    </View>
                    <Image 
                        source={icons.arrow}
                        className="size-4 rotate-180"
                        tintColor="#999"
                    />
                </TouchableOpacity>

                <TouchableOpacity className="bg-dark-100 rounded-lg px-4 py-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3">
                        <Image 
                            source={icons.star}
                            className="size-5"
                            tintColor="#fff"
                        />
                        <Text className="text-white font-semibold">Favorite Movies</Text>
                    </View>
                    <Image 
                        source={icons.arrow}
                        className="size-4 rotate-180"
                        tintColor="#999"
                    />
                </TouchableOpacity>

                <TouchableOpacity className="bg-dark-100 rounded-lg px-4 py-4 mb-6 flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3">
                        <Image 
                            source={icons.search}
                            className="size-5"
                            tintColor="#fff"
                        />
                        <Text className="text-white font-semibold">History</Text>
                    </View>
                    <Image 
                        source={icons.arrow}
                        className="size-4 rotate-180"
                        tintColor="#999"
                    />
                </TouchableOpacity>

                {/* Logout Button */}
                <TouchableOpacity className="bg-accent rounded-lg py-3.5 flex-row items-center justify-center mb-4">
                    <Text className="text-white font-semibold text-base">Logout</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    )
};
export default Profile;