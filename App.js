import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginUsuario from './Pages/LoginUsuario';  
import RegistroUsuario from './Pages/RegistroUsuario'; 
import CadastroDePets from './Pages/CadastroDePets';
import Home from './Pages/Home';
import BanhoeTosa from './Pages/BanhoeTosa';
import Veterinarios from './Pages/Veterinarios';

import Produtos from './Pages/Produtos';

import ProdutosCachorros from './Pages/Cachorros/Produtoscachorros';
import RacoesCachorros from './Pages/Cachorros/RacoesCachorros';
import HigieneCachorros from './Pages/Cachorros/HigieneCachorros';
import SaudeCachorros from './Pages/Cachorros/SaudeCachorros';
import AcessoriosCachorros from './Pages/Cachorros/AcessoriosCachorros';
import BrinquedosCachorros from './Pages/Cachorros/BrinquedosCachorros';


import ProdutosGatos from './Pages/Gatos/ProdutosGatos';
import RacoesGatos from './Pages/Gatos/RacoesGatos';
import HigieneGatos from './Pages/Gatos/HigieneGatos';
import SaudeGatos from './Pages/Gatos/SaudeGatos';
import AcessoriosGatos from './Pages/Gatos/AcessoriosGatos';
import BrinquedosGatos from './Pages/Gatos/BrinquedosGatos';


const Stack = createStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator>

          <Stack.Screen name="LoginUsuario" component={LoginUsuario} options={{ headerShown: false }} />
          <Stack.Screen name="RegistroUsuario" component={RegistroUsuario} options={{ title: 'Registrar-se' }} />
          <Stack.Screen name="CadastroDePets" component={CadastroDePets} options={{ title: 'Cadastrar' }} />
          <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
          <Stack.Screen name="BanhoeTosa" component={BanhoeTosa} options={{ headerShown: false }} />
          <Stack.Screen name="Veterinarios" component={Veterinarios} options={{ headerShown: false }} />

          <Stack.Screen name="Produtos" component={Produtos} options={{ headerShown: false }} />

          {/*Cachorros*/}
          <Stack.Screen name="ProdutosCachorros" component={ProdutosCachorros} options={{ title: 'Cachorros' }} />
          <Stack.Screen name="RacoesCachorros" component={RacoesCachorros} options={{ title: 'Ração' }} />
          <Stack.Screen name="HigieneCachorros" component={HigieneCachorros} options={{ title: 'Higiene e Limpeza' }} />
          <Stack.Screen name="SaudeCachorros" component={SaudeCachorros} options={{ title: 'Saúde' }} />
          <Stack.Screen name="AcessoriosCachorros" component={AcessoriosCachorros} options={{ title: 'Acessórios' }} />
          <Stack.Screen name="BrinquedosCachorros" component={BrinquedosCachorros} options={{ title: 'Brinquedos' }} />

          {/*Gatos*/}
          <Stack.Screen name="ProdutosGatos" component={ProdutosGatos} options={{ title: 'Gatos' }} />
          <Stack.Screen name="RacoesGatos" component={RacoesGatos} options={{ title: 'Ração' }} />
          <Stack.Screen name="HigieneGatos" component={HigieneGatos} options={{ title: 'Higiene e Limpeza' }} />
          <Stack.Screen name="SaudeGatos" component={SaudeGatos} options={{ title: 'Saúde' }} />
          <Stack.Screen name="AcessoriosGatos" component={AcessoriosGatos} options={{ title: 'Acessórios' }} />
          <Stack.Screen name="BrinquedosGatos" component={BrinquedosGatos} options={{ title: 'Brinquedos' }} />

        </Stack.Navigator>
      </NavigationContainer>
  );
}
