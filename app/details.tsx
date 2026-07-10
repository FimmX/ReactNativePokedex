import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text } from "react-native";

export default function Details() {
    const params = useLocalSearchParams();
    console.log(params);
    useEffect(() => { }, []);

    async function fetchPkmURL() {
        // try {
        //     const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.name}`);   
        // }catch (error) {
        //     console.error(error);
        // };
    }
  return (
    <>
        <Stack.Screen options={{ title: params.name as string}} />
        <ScrollView 
        contentContainerStyle={{ gap: 16, padding: 16, backgroundColor: "red", }} >
                <Text>asd</Text>
        </ScrollView>
    </>
  );
}
