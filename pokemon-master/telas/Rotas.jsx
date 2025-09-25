import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreens from "./SplashScreens";
import PokemonDetailScreen from "./PokemonDetailScreen";
import Pokemons from "./Pokemons";

const Stack = createNativeStackNavigator();

export default function Rotas() {
    return (
        <Stack.Navigator initialRouteName="SplashScreens">
            <Stack.Screen 
                name="SplashScreens" 
                component={SplashScreens} 
                options={{ headerShown: false }} 
            />
            <Stack.Screen 
                name="PokemonDetail" 
                component={PokemonDetailScreen} 
                options={{ headerShown: false }} 
            />
        </Stack.Navigator>
    );
}