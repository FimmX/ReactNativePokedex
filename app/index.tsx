import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  typeBadge: {
    padding: 5,
    borderRadius: 5,
    fontSize: 20,
    marginRight: 5,
    backgroundColor: "rgba(255, 255, 255, 0.4)"
  },
  title:{
    fontSize: 30,
    fontWeight: "bold",
    borderRadius: 5,
    marginRight: 5,
    color: "#fff",
  },
  cardbody: {
    flex: 1, padding: 20,
    borderRadius: 12,marginBottom: 10,
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
  }  
});
interface Pokemon {
  name:string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface  PokemonType{
  type:{
    name: string;
    url: string;
  };
}

const colorType: Record<string, string> ={
  grass: "#73d455",
  fire: "#FF4500",
  water: "#1E90FF",
  poison: "#A020F0",
  bug: "#9ACD32",
  flying: "#87CEEB",
}

export default function Index() {

  
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
  fetchData()
  },[]);

  async function fetchData() {
    try{
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=9");
      const data = await response.json();
      
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const response = await fetch(pokemon.url);
          const details = await response.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_shiny,
            imageBack: details.sprites.back_shiny,
            types: details.types,
          };
        })
      );
      //console.log(data);
      setPokemons(detailedPokemons);
    }catch(error){
      console.error(error);
    }
  }

  const getGradientColors = (types: PokemonType[]) => {
    const colors = types.map(t => colorType[t.type.name] || "#a0a0a0");
    return colors.length === 1 ? [colors[0], colors[0]] : colors;
  };

  return (

    <ScrollView contentContainerStyle={{ gap: 5, padding: 16}} >
      
      {pokemons.map((pokemon: Pokemon) => (
        
        <Link key={pokemon.name} 
        href={{ pathname: '/details', params: { name: pokemon.name } }} style={{ textDecorationLine: "none" }}>
        {/* @ts-ignore */}
        <LinearGradient colors={getGradientColors(pokemon.types)}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardbody}>
          <Text style={styles.title}>{pokemon.name.toUpperCase()}</Text>
          
          <View style={{ flexDirection: "row" }}>
            {pokemon.types.map((typeInfo: PokemonType) => (
              <Text key={typeInfo.type.name} style={styles.typeBadge}>
                {typeInfo.type.name}
              </Text>
            ))}
          </View>

          <View style={{ flexDirection: "row" }}>
            <Image 
              source={{ uri: pokemon.image }}
              style={{ width: 150, height: 150 }}
            /><Image 
              source={{ uri: pokemon.imageBack }}
              style={{ width: 150, height: 150 }}
            />
          </View>

        </LinearGradient>
        </Link>
      ))}
    </ScrollView>
  );
}
