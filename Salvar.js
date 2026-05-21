import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  ImageBackground,
  TouchableHighlight,
} from "react-native";
import { stylesButton } from "./src/styles/stylesButton.js";
import { useState } from "react";

export default function App() {
  const [Usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("./src/image/fundoFlowers.jpg")}
        style={{ width: "100%", height: "100%" }}
      >
        <View style={styles.inicial}></View>
        <View style={styles.card}>
          <View style={styles.viewText}>
            <Text style={styles.titulo}>Faça seu Login</Text>
          </View>
          <View style={styles.viewInput}>
            <TextInput
              style={styles.input}
              placeholder="Digite o seu Usuario"
              value={Usuario}
              onChangeText={(value) => setUsuario(value)}
            />
            <TextInput
              style={styles.input}
              placeholder="Digite sua Senha"
              value={senha}
              secureTextEntry={true}
              onChangeText={(value) => setSenha(value)}
            />
           
            <TouchableHighlight
              style={[stylesButton.Button, stylesButton.Info] }
            >
              <Text>Entrar</Text>
            </TouchableHighlight>
          </View>

          <StatusBar style="auto" />
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  card: {
    backgroundColor: "#c448eeff",
    width: "100%",
    height: "70%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    pading: 20,
    paddingEnd: 30,
    position: "absolute",
    bottom: 0,
  },

  titulo: {
    Color: "#8c0094ff",
    fontSize: 26,
    fontStyle: "italic",
  },

  input: {
    paddingLeft: 10,
    borderWidth: 5,
    borderColor: "#8c0094ff",
    backgroundColor:"#e100ffd4",
    padding: 15,
    width: "90%",
    margin: 10,
    marginEnd: 20,
    borderRadius: 10,
    justifyContent:"flex-start"
    
  },

  viewText:{
    color: "#510063ff",
    width: "100%",
    height: "15%",
    marginTop: 20,
    
  },

  viewInput: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
    height: "80%",
    margin: 20,
  }
});
