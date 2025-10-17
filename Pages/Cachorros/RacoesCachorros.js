import {View,Text,TouchableOpacity,StyleSheet,Image,ScrollView,} from 'react-native';
import React from 'react';

export default function RacoesCachorros({ navigation }) {

  const produtos = [
    {id: '1', 
    nome: 'Ração Seca Suprema Sabor Carne para Cães Adultos - 20Kg', 
    preco: 'R$ 127,90', 
    imagem: 'https://a-static.mlcdn.com.br/800x560/racao-seca-suprema-sabor-carne-para-caes-adultos-20-kg/petloveoficial/31027535567/d3cd1bab064d33076c4cb783235f4da5.jpeg'},
    {
      id: '2', 
      nome: 'Ração Seca Magnus Todo Dia Carne para Cães Adultos - 20Kg',
      preco: 'R$ 144,90', 
      imagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_861461-MLU70620353954_072023-F.webp'},
    {
      id: '3', 
      nome: 'Ração Seca Quatree Supreme Frango e Batata Doce Cães Adultos - 15Kg', 
      price: 'R$ 282,35', 
      imagem: 'https://tudodebicho.vtexassets.com/arquivos/ids/176514-800-auto?v=638399020913970000&width=800&height=auto&aspect=true'},
    {
      id: '4', 
      nome: 'Ração GranPlus Menu Carne e Arroz para Cães Filhotes - 20Kg',
      preco: 'R$ 224,90', 
      imagem: 'https://m.media-amazon.com/images/I/614d70HGl6L.__AC_SX300_SY300_QL70_ML2_.jpg'},
    {
      id: '5', 
      nome: 'Ração Premier Pet Ambientes Internos Frango e Salmão - 12Kg', 
      preco: 'R$ 249,65', 
      imagem: 'https://www.petlove.com.br/images/products/266101/product/Ra%C3%A7%C3%A3o_Premier_Pet_Ambientes_Internos_C%C3%A3es_Adultos_Frango_e_Salm%C3%A3o_-_12_Kg_3108233-4_1.jpg?1674080949'},
    {
      id: '6', 
      nome: 'Ração Premier Pet Raças Específicas Shih Tzu Filhote - 2,5Kg', 
      preco: 'R$ 85,51', 
      imagem: 'https://www.petlove.com.br/images/products/266039/product/Ra%C3%A7%C3%A3o_Premier_Pet_Ra%C3%A7as_Espec%C3%ADficas_Shih_Tzu_Filhote_-_2_5_Kg_310011_1.jpg?1674072159'},
  ];

  return (

    <ScrollView style={styles.container}>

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
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF',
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
