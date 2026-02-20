import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import {FontAwesome} from '@expo/vector-icons';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={(styles.retangulo)}>
      <Image 
      source={require('./assets/foto.png')}
      style={styles.imagem}
        resizeMode="contain" />

      <Text style={styles.texto}>Dev Ana Júlia</Text>
      <Text style={styles.textoPequeno}>Full Stack Developer</Text>
      <View style={styles.socialRow}>
      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='github' size={40} color= "#000000" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='linkedin' size={40} color= "#000000" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='envelope' size={40} color= "#000000" />
      </TouchableOpacity>
      </View>

      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a37cff41',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
   retangulo: {
  width: 300,
  height: 500,
  borderRadius: 12,
  backgroundColor: '#ffffff',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 10,
 },
 imagem: {
   width: 200,
   height: 150,
   marginBottom: 20,
   borderRadius: 12,
 },
 texto: {
   fontSize: 30,
  fontWeight: 'bold',
  marginHorizontal: 15,
 },
 textoPequeno: {
   fontSize: 18,
   color: '#000000',
   marginTop: 10,
 },
 socialRow: {
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 15,
  marginBottom: 30,
 },
 socialButton: {
  width: 60,
  height: 50,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
 },
 
});
