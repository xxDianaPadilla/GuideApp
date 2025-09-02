import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ListaPeliculasScreen } from '../screens/ListaPeliculasScreen';
import { FormularioPeliculaScreen } from '../screens/FormularioPeliculaScreen';
import { DetallePeliculaScreen } from '../screens/DetallePeliculaScreen';

const Stack = createStackNavigator();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="ListaPeliculas"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#3498db',
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen
                    name="ListaPeliculas"
                    component={ListaPeliculasScreen}
                    options={{ title: 'Películas' }}
                />
                <Stack.Screen
                    name="FormularioPelicula"
                    component={FormularioPeliculaScreen}
                    options={({ route }) => ({
                        title: route.params?.pelicula ? 'Editar Película' : 'Nueva Película'
                    })}
                />
                <Stack.Screen
                    name="DetallePelicula"
                    component={DetallePeliculaScreen}
                    options={{ title: 'Detalle' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};