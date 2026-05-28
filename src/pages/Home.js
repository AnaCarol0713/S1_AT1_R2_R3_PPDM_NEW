import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity, 
    ImageBackground
} from "react-native";

import { useRoute } from "@react-navigation/native";

import { useNavigation } from "@react-navigation/native";

export default function Home() {

   const navigation = useNavigation();
    const route = useRoute();
    const { NomeUsuario} = route.params;

    return (
        
        <ImageBackground 
        source={require("../assets/image/FundoDoce.png")}
        style={{ flex: 1 }}
               >
        <View style={styles.container}>
        
            <Text style={styles.titulo}>
                Bem-vindo ao Nosso site {NomeUsuario}
            </Text>
            

            <Text style={styles.subtitulo}>
                Você entrou na Home 
            </Text>

            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.navigate("Login")}
            >
                <Text style={styles.textoBotao}>
                    Voltar para Login
                </Text>
            </TouchableOpacity>
            </View>
        </ImageBackground>

    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    titulo: {
        fontSize: 36,
        fontWeight: "bold",
        color: "#ad0d78ff",
        marginBottom: 10,
    },

    subtitulo: {
        fontSize: 18,
        color: "#ce22c0ff",
        marginBottom: 40,
    },

    botao: {
        width: "100%",
        height: 50,
        backgroundColor: "#ce22baff",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    textoBotao: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },

    

});