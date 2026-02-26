import { Image, ScrollView, Text, View } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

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
                <View className="mt-10 mb-8 items-center">
                    <Text className="text-white font-bold text-2xl">
                        My Profile
                    </Text>
                </View>

                <View className="bg-dark-100 rounded-xl p-6 mb-6">
                    <View className="bg-accent rounded-full p-4 mb-4 items-center">
                        <Image 
                            source={icons.person}
                            className="size-12"
                            tintColor={"#fff"}
                        />
                    </View>
                    <Text className="text-white text-center">
                        John Doe
                    </Text>
                </View>

            </ScrollView>
            
        </View>
    )
};
export default Profile;