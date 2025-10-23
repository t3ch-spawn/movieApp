import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import React from "react";
import { Image, ImageBackground, Text, View } from "react-native";

const _layout = () => {
  const tabs: { name: string; title: string; icon: string }[] = [
    { name: "index", title: "Home", icon: "home" },
    { name: "Search", title: "Search", icon: "search" },
    { name: "Saved", title: "Saved", icon: "save" },
    { name: "Profile", title: "Profile", icon: "person" },
  ];

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#0f0D23",
          marginHorizontal: 20,
          marginBottom: 30,
          borderRadius: 50,
          paddingHorizontal: 20,
          height: 52,
          width: "90%",
          overflow: "hidden",
          position: "absolute",
          borderColor: "#0f0d23",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        },
        // tabBarItemStyle: {
        //   height: 52,
        //   justifyContent: "center",
        //   alignItems: 'center',
        //   display: "flex",
        //   flexDirection: "row",

        // },
      }}
    >
      {tabs.map((myTab, idx) => {
        return (
          <Tabs.Screen
            key={idx}
            name={myTab.name}
            options={{
              headerShown: false,
              title: myTab.title,
              tabBarIcon: ({ focused }) => {
                if (focused) {
                  return (
                    <>
                      <ImageBackground
                        className="min-w-[100px] my-auto min-h-[40px] gap-[4px] rounded-full overflow-hidden justify-center items-center flex flex-row"
                        source={images.highlight}
                      >
                        <Image
                          source={icons[myTab.icon]}
                          tintColor="#151312"
                          className="size-5"
                        />
                        <Text>{myTab.title}</Text>
                      </ImageBackground>
                    </>
                  );
                } else {
                  return (
                    <View className="my-auto min-h-[40px] flex justify-center items-center">
                      <Image tintColor="#A8B5DB" source={icons[myTab.icon]} />
                    </View>
                  );
                }
              },
            }}
          />
        );
      })}
    </Tabs>
  );
};

export default _layout;
