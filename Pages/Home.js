import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView} from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { BottomNavigation } from 'react-native-paper';

export default function Home({ navigation, route }) {

  const { userName } = route.params;

  const produtos = [
  { id: '1', nome: 'Bowl Future Pet para Cães e Gatos', preco: 'R$ 77,90', imagem:'https://www.petlove.com.br/images/products/251760/product/Bowl_Future_Pet_para_C%C3%A3es_e_Gatos_-_1100_mL_2765008_%281%29.jpg?1642454448'},
  { id: '2', nome: 'Brinquedo Chalesco Pelúcia Macaco', preco: 'R$ 32,10', imagem: 'https://www.petlove.com.br/images/products/284416/product/2.jpg?1720807280'},
  { id: '3', nome: 'Tapete Higiênico São Francisco Fofo Pads para Cães - 30 unidades', preco: 'R$ 64,99', imagem: 'https://www.petlove.com.br/images/products/211707/product/Tapete_Higi%C3%AAnico_S%C3%A3o_Francisco_Fofo_Pads_para_C%C3%A3es_30-und..jpg?1627679236' },
  { id: '4', nome: 'Ração Seca Suprema Sabor Carne para Cães Adultos - 20Kg', preco: 'R$ 127,90', imagem: 'https://www.petlove.com.br/images/products/282485/hd_no_extent/3107549.jpg?1717781344'},
  ];

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'Home', title: 'Home', icon: 'home' },
  ]);

  const HomeRoute = () => <Text>home</Text>;

  const renderScene = BottomNavigation.SceneMap({
    Home: HomeRoute,
  });


  return (
    
    <ScrollView style={styles.container}>

      <View style={styles.menu}>

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="menu" size={50} color="black" />
        </TouchableOpacity>

        <Image source={require('../Images/Logo2.png')} style={styles.logo} />

        <TouchableOpacity style={styles.icone}>
          <Ionicons name="person-circle-outline" size={50} color="black" />
        </TouchableOpacity>
        
      </View>
      
      <Text style={{fontSize: 25, marginLeft: 29, marginTop: 35}}>Olá, {userName}</Text>
      <Text style={{fontSize: 16, marginLeft: 30,}}>Bem vindo de volta</Text>

      <View style={styles.botoes}>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('BanhoeTosa')}>
           <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 120, color: '#fff'}}>Banho e Tosa</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('Veterinarios')}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 120, color: '#fff'}}>Veterinários</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.botoes}>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('Produtos')}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 120, color: '#fff'}}>Produtos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botoes2} onPress={() => navigation.navigate('Pets')}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 120, color: '#fff'}}>Pets</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.sla2}> 

        <View style={styles.sla}></View>

        <View style={styles.sla}></View>
    
      </View>

      <Text style={{fontSize: 20, fontWeight: 'bold', marginTop: 30, marginLeft: 30 }}>Produtos recomendados</Text>
     
      <View style={styles.produtosContainer}>

        {produtos.map((produto) => (

          <TouchableOpacity key={produto.id} style={styles.produtos2}>

            <View style={styles.produtoQuadrado}>
              <Image source={{ uri: produto.imagem }} style={styles.produtoImagem} />
            </View>

            <Text style={styles.nome}>{produto.nome}</Text>
            <Text style={styles.preco1}>A partir de</Text>
            <Text style={styles.preco}>{produto.preco}</Text>

          </TouchableOpacity>

        ))}

      </View>

      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  sla:{
    width: '100%',
    height: 180,
    backgroundColor: '#D1E8FF',
    alignItems: 'center',
    borderRadius: 15,
    marginTop: 30,
  },

  sla2:{
    alignItems: 'center', 
    paddingHorizontal: 30,
  },
  
  botoes:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'center', 
    marginTop: 20,
    paddingHorizontal: 30,
  },

  botoes2:{
    width: '47%',
    height: 165,
    backgroundColor: '#0047AB',
    borderRadius: 15,
    alignItems: 'center',
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    backgroundColor: '#fff',
    elevation: 4,
    height: 125,
  },

  rodape:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    backgroundColor: '#fff',
    elevation: 10,
    height: 85,

  },

  logo: {
    width: 200, 
    height: 200,
    marginBottom: -30,
  },

  icone: {
    paddingHorizontal: 25,
    marginBottom: -30,
  },

  produtosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    marginTop: 20,
  },

  produtos2: {
    width: '47%',
    alignItems: 'center',
    marginBottom: 20, 
  },

  produtoQuadrado: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#D9D9D9',
    paddingVertical: 10,
    height: 165,
  },

  produtoImagem: {
    marginTop: 9,
    width: 125,
    height: 125,
  },

  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 7,
    width: '89%',
    textAlign: 'justify',
  },

  preco1: {
    fontSize: 14,
    textAlign: 'left',
    width: '89%',
    marginTop: 2,
  },

  preco: {
    fontSize: 16,
    textAlign: 'left',
    width: '89%',
    marginTop: 2,
    fontWeight: 'bold',
  },
});