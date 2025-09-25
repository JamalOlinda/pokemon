import React from "react";
import { View, Text, StyleSheet, Image, Pressable, StatusBar } from "react-native";
import { useNavigation, useRoute } from '@react-navigation/native';

export default function PokemonDetailScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { pokemon } = route.params;

    return (
        <View style={[styles.detailContainer, { backgroundColor: pokemon.color }]}>
            <StatusBar hidden={true} />
            <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
            </Pressable>
            <Text style={styles.pokemonTitle}>{pokemon.name}</Text>
            <Image source={pokemon.image} style={styles.detailPokemonImage} />
            <Text style={styles.detailPokemonName}>{pokemon.name}</Text>
            <View style={styles.detailsCard}>
                <Text style={styles.detailText}>- Altura: {pokemon.height}</Text>
                <Text style={styles.detailText}>- Peso: {pokemon.weight}</Text>
                <Text style={styles.detailText}>- Tipo: {pokemon.type}</Text>
                <Text style={styles.detailText}>- Fraquezas: {pokemon.weakness}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    detailContainer: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    pokemonTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        position: 'absolute',
        top: 60,
        left: 60,
    },
    detailPokemonImage: {
        width: 200,
        height: 200,
        resizeMode: 'contain',
        marginBottom: 20,
        marginTop: 40,
    },
    detailPokemonName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 20,
    },
    detailsCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 15,
        padding: 20,
        width: '90%',
        alignItems: 'flex-start',
    },
    detailText: {
        fontSize: 16,
        color: 'white',
        fontWeight: 'bold',
        lineHeight: 30,
    },
});