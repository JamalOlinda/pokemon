import React from "react";
import { View, Text, ImageBackground, StyleSheet, Pressable } from "react-native";

export default function PokemonCard({ pokemon, pokemonColor, onPress }) {
    return (
        <Pressable onPress={onPress} style={[styles.card, { backgroundColor: pokemonColor }]}>
            <ImageBackground
                source={pokemon.image}
                style={styles.imageBackground}
                imageStyle={styles.pokemonImage}
            >
                <Text style={styles.pokemonName}>{pokemon.name}</Text>
            </ImageBackground>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 150,
        height: 180,
        margin: 10,
        borderRadius: 15,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    imageBackground: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 10,
    },
    pokemonImage: {
        resizeMode: "contain",
        width: "100%",
        height: "100%",
        position: "absolute",
        top: 0,
        left: 0,
        opacity: 0.2,
    },
    pokemonName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
        textTransform: "capitalize",
    },
});