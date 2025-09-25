import React, { useEffect, useState } from "react";
import {
    StatusBar,
    ImageBackground,
    StyleSheet,
    Image,
    View,
    ScrollView,
    Text,
} from "react-native";
import Pokemons from "./Pokemons";
import Fundo from "../imagens/fundo.jpg";
import Carregando from "../imagens/carregando.gif";
import Titulo from "../imagens/logomarca_pokemon.png";
import squirtleImage from "../imagens/Squirtle.png";
import charmanderImage from "../imagens/charmander.png";
import zubatImage from "../imagens/zubat.png";
import charmeleonImage from "../imagens/Charmeleon.png";
import bulbasaurImage from "../imagens/bulbassauro.png";
import sandslashImage from "../imagens/Sandslash.png";

const pokemonList = [
    { name: "Squirtle", image: squirtleImage, color: "#48a3b0", height: "0.5m", weight: "9.0kg", type: "Água", weakness: "Elétrico, Grama" },
    { name: "Charmander", image: charmanderImage, color: "#9b4e32", height: "0.6m", weight: "8.5kg", type: "Fogo", weakness: "Água, Terra, Rocha" },
    { name: "Zubat", image: zubatImage, color: "#6c436e", height: "0.8m", weight: "7.5kg", type: "Veneno, Voador", weakness: "Psíquico, Gelo, Elétrico, Rocha" },
    { name: "Charmeleon", image: charmeleonImage, color: "#b53030", height: "1.1m", weight: "19.0kg", type: "Fogo", weakness: "Água, Terra, Rocha" },
    { name: "Bulbasaur", image: bulbasaurImage, color: "#51B93F", height: "0.7m", weight: "6.9kg", type: "Grama, Veneno", weakness: "Fogo, Psíquico, Voador, Gelo" },
    { name: "Sandslash", image: sandslashImage, color: "#b28b32", height: "1.0m", weight: "29.5kg", type: "Terra", weakness: "Água, Grama, Gelo" },
];

export default function SplashScreens({ navigation }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <ImageBackground source={Fundo} style={styles.splashContainer} resizeMode="cover"> 
                <StatusBar hidden={true} />
                <View style={styles.loadingContainer}> 
                    <Image source={Carregando} style={styles.loadingGif} />
                    <Text style={styles.loadingText}>Carregando</Text> 
                </View>
            </ImageBackground>
        );
    }

    return (
        <View style={styles.mainContainer}>
            <Image source={Titulo} style={styles.titleImage} />
            <ScrollView contentContainerStyle={styles.cardContainer}>
                {pokemonList.map((pokemon, index) => (
                    <Pokemons
                        key={index}
                        pokemon={pokemon}
                        pokemonColor={pokemon.color}
                        onPress={() => navigation.navigate('PokemonDetail', { pokemon })}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    splashContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingContainer: {
        alignItems: "center",
    },
    loadingGif: {
        width: 100,
        height: 100,
        resizeMode: "contain",
        marginTop: 500
    },
    loadingText: {
        color: "#fff",
        marginTop: 10,
        fontSize: 16,
        fontWeight: "bold",
    },
    mainContainer: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        paddingTop: 50,
    },
    titleImage: {
        width: "80%",
        height: "25%",
        resizeMode: "contain",
        marginBottom: 20,
    },
    cardContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
    },
});