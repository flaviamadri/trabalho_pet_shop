import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function Veterinarios({ navigation }) {

  return (

    <ScrollView style={styles.container}>

      <View style={styles.menu}>

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="menu" size={50} color="black" />
        </TouchableOpacity>

        <Image source={require('../Images/Logo2.png')} style={styles.imagem} />

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="person-circle-outline" size={50} color="black" />
        </TouchableOpacity>

      </View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 4,
    height: 125,
  },

  imagem: {
    width: 200,
    height: 200,
    marginBottom: -30,
  },

  icone: {
    paddingHorizontal: 25,
    marginBottom: -30,
  },
});
