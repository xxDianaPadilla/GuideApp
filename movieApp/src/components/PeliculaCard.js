import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';

export const PeliculaCard = ({
    pelicula,
    onEdit,
    onDelete,
    onPress
}) => {
    const handleDelete = () => {
        Alert.alert(
            'Confirmar eliminación',
            `¿Estás seguro de que quieres eliminar "${pelicula.pelicula}"?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => onDelete(pelicula.id),
                },
            ],
        );
    };

    return (
        <TouchableOpacity style={styles.card} onPress={() => onPress(pelicula)}>
            <View style={styles.cardContent}>
                <Text style={styles.titulo}>{pelicula.pelicula}</Text>
                <Text style={styles.genero}>{pelicula.genero}</Text>
                <Text style={styles.estreno}>Año: {pelicula.estreno}</Text>
                <View style={styles.calificacionContainer}>
                    <Text style={styles.calificacion}>
                        ⭐ {pelicula.calificacion}/10
                    </Text>
                </View>

                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        style={[styles.button, styles.editButton]}
                        onPress={() => onEdit(pelicula)}
                    >
                        <Text style={styles.buttonText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.deleteButton]}
                        onPress={handleDelete}
                    >
                        <Text style={styles.buttonText}>Eliminar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginHorizontal: 20,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    cardContent: {
        flex: 1,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    genero: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    estreno: {
        fontSize: 14,
        color: '#666',
        marginBottom: 10,
    },
    calificacionContainer: {
        alignItems: 'flex-start',
        marginBottom: 15,
    },
    calificacion: {
        fontSize: 16,
        fontWeight: '500',
        color: '#f39c12',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 5,
        marginHorizontal: 5,
    },
    editButton: {
        backgroundColor: '#3498db',
    },
    deleteButton: {
        backgroundColor: '#e74c3c',
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '500',
    },
});