import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity
} from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { ImageBackground } from "react-native-web";

export default function cadastro() {
    const navigation = useNavigation()

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [usuario, setUsuario] = useState("");

     const Cadastrar = () => {

        if (email === "" || senha === "" || usuario === "") {
            alert("Preencha todos os campos!");
        } else {
            alert("Cadastro realizado com sucesso");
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
                Faça seu Cadastro
            </Text>
            <TextInput
                style={styles.input}
                placeholder="Digite seu Nome de Usuario"
                value={usuario}
                onChangeText={(value) => setUsuario(value)}
            />
             <TextInput
              style={styles.input}
              placeholder="Digite o seu Email"
              value={email}
              onChangeText={(value) => setEmail(value)}
            />
            <TextInput
              style={styles.input}
              placeholder="Digite sua Senha"
              value={senha}
              secureTextEntry={true}
              onChangeText={(value) => setSenha(value)}
            />
           
            <TouchableOpacity style={styles.botao}>
                <Text style={styles.textoBotao} onPress={Cadastrar} >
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
        borderColor: "#fc84eeff",
    },

    botao: {
        width: "100%",
        height: 50,
        backgroundColor: "#ce22b1ff",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },

    textoBotao: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },

});

