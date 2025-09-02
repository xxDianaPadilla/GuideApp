import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';

export const DetallePeliculaScreen = ({ navigation, route }) => {
    const { pelicula } = route.params;

    const handleEdit = () => {
        navigation.navigate('FormularioPelicula', { pelicula });
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>{pelicula.pelicula}</Text>
                    <View style={styles.calificacionContainer}>
                        <Text style={styles.calificacion}>⭐ {pelicula.calificacion}/10</Text>
                    </View>
                </View>

                <View style={styles.detailsContainer}>
                    <View style={styles.detailRow}>
                        <Text style={styles.label}>Género:</Text>
                        <Text style={styles.value}>{pelicula.genero}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Text style={styles.label}>Año de Estreno:</Text>
                        <Text style={styles.value}>{pelicula.estreno}</Text>
                    </View>

                    <View style={styles.detailRow}>
                        <Text style={styles.label}>ID:</Text>
                        <Text style={styles.value}>{pelicula.id}</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                    <Text style={styles.editButtonText}>Editar Película</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        padding: 20,
    },
    header: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        textAlign: 'center',
    },
    calificacionContainer: {
        alignItems: 'center',
    },
    calificacion: {
        fontSize: 20,
        fontWeight: '600',
        color: '#f39c12',
    },
    detailsContainer: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f1f1',
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: '#666',
    },
    value: {
        fontSize: 16,
        color: '#333',
        fontWeight: '400',
    },
    editButton: {
        backgroundColor: '#3498db',
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});