import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { usePeliculas } from '../hooks/usePeliculas';
import { PeliculaCard } from '../components/PeliculaCard';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const ListaPeliculasScreen = ({ navigation }) => {
    const {
        peliculas,
        loading,
        error,
        eliminarPelicula,
        obtenerPeliculas,
    } = usePeliculas();

    const handleEdit = (pelicula) => {
        navigation.navigate('FormularioPelicula', { pelicula });
    };

    const handleDelete = async (id) => {
        try {
            await eliminarPelicula(id);
            Alert.alert('Éxito', 'Película eliminada correctamente');
        } catch (error) {
            Alert.alert('Error', 'No se pudo eliminar la película');
        }
    };

    const handlePress = (pelicula) => {
        navigation.navigate('DetallePelicula', { pelicula });
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            obtenerPeliculas();
        });
        return unsubscribe;
    }, [navigation]);

    const handleRefresh = () => {
        obtenerPeliculas();
    };

    if (loading && peliculas.length === 0) {
        return <LoadingSpinner message="Cargando películas..." />;
    }

    if (error && peliculas.length === 0) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Error: {error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={handleRefresh}>
                    <Text style={styles.retryText}>Reintentar</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={peliculas}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <PeliculaCard
                        pelicula={item}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onPress={handlePress}
                    />
                )}
                refreshing={loading}
                onRefresh={handleRefresh}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('FormularioPelicula')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    listContainer: {
        paddingVertical: 10,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        fontSize: 16,
        color: '#e74c3c',
        textAlign: 'center',
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: '#3498db',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
    },
    retryText: {
        color: '#fff',
        fontWeight: '500',
    },
    fab: {
        position: 'absolute',
        bottom: 50,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    fabText: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
});