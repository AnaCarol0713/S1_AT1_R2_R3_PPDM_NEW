import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ImageBackground
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";

export default function Login() {

    const navigation = useNavigation();
    const route = useRoute();

    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");

    const login = () => {
    if (senha === "" || usuario === "") {
        alert("Senha ou Usuario não preenchido");
    } else {
        alert("Efetuado com sucesso");
        navigation.navigate("Home",{
                    NomeUsuario: usuario
                });
    }
};

    return (
        <ImageBackground  
        source={require("../assets/image/FundoDoce.png")}
        style={{ flex: 1 }}>
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Faça seu Login
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Usuário"
                value={usuario}
                onChangeText={setUsuario}
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry={true}
                value={senha}
                onChangeText={setSenha}
            />

            <TouchableOpacity
                style={styles.botaoEntrar}
                onPress={login}
            >
                <Text style={styles.textoBotao}>
                    Entrar
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoCadastro}
                onPress={() => navigation.navigate("cadastro")}
            >
                <Text style={styles.textoBotao}>
                    Cadastrar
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
        color: "#ad0d7aff",
        marginBottom: 40,
    },

    input: {
        width: "100%",
        height: 50,
        backgroundColor: "#ffc8e8ff",
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        borderWidth: 2,
        borderColor: "#fc84d6ff",
    },

    botaoEntrar: {
        width: "100%",
        height: 50,
        backgroundColor: "#f755d9ff",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 10,
    },

    botaoCadastro: {
        width: "100%",
        height: 50,
        backgroundColor: "#f755d9ff",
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