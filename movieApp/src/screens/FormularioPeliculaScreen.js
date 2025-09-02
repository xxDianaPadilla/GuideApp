import React, { useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { usePeliculas } from '../hooks/usePeliculas';
import { useForm } from '../hooks/useForm';

export const FormularioPeliculaScreen = ({ navigation, route }) => {
    const { pelicula } = route.params || {};
    const isEditing = !!pelicula;

    const { crearPelicula, actualizarPelicula, obtenerPeliculas, loading } = usePeliculas();

    const { values, handleChange, reset, setFormValues } = useForm({
        genero: '',
        estreno: '',
        pelicula: '',
        calificacion: '',
    });

    useEffect(() => {
        if (isEditing && pelicula) {
            // Usamos setFormValues para establecer todos los valores de una vez
            setFormValues({
                genero: pelicula.genero || '',
                estreno: pelicula.estreno?.toString() || '',
                pelicula: pelicula.pelicula || '',
                calificacion: pelicula.calificacion?.toString() || '',
            });
        }
    }, [pelicula, isEditing]);

    const validateForm = () => {
        if (!values.pelicula.trim()) {
            Alert.alert('Error', 'El título de la película es obligatorio');
            return false;
        }
        if (!values.genero.trim()) {
            Alert.alert('Error', 'El género es obligatorio');
            return false;
        }
        if (!values.estreno.trim()) {
            Alert.alert('Error', 'El año de estreno es obligatorio');
            return false;
        }
        if (!values.calificacion.trim()) {
            Alert.alert('Error', 'La calificación es obligatoria');
            return false;
        }

        const estrenoNum = parseInt(values.estreno);
        const calificacionNum = parseInt(values.calificacion);

        if (isNaN(estrenoNum) || estrenoNum < 1900 || estrenoNum > 2030) {
            Alert.alert('Error', 'El año debe estar entre 1900 y 2030');
            return false;
        }

        if (isNaN(calificacionNum) || calificacionNum < 1 || calificacionNum > 10) {
            Alert.alert('Error', 'La calificación debe estar entre 1 y 10');
            return false;
        }

        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        const peliculaData = {
            genero: values.genero.trim(),
            estreno: parseInt(values.estreno),
            pelicula: values.pelicula.trim(),
            calificacion: parseInt(values.calificacion),
        };

        try {
            if (isEditing) {
                await actualizarPelicula(pelicula.id, peliculaData);
                Alert.alert('Éxito', 'Película actualizada correctamente');
            } else {
                await crearPelicula(peliculaData);
                Alert.alert('Éxito', 'Película creada correctamente');
            }

            // Refrescamos la lista de películas antes de navegar de vuelta
            await obtenerPeliculas();
            navigation.goBack();
        } catch (error) {
            Alert.alert(
                'Error',
                isEditing
                    ? 'No se pudo actualizar la película'
                    : 'No se pudo crear la película'
            );
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView style={styles.scrollContainer}>
                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Título de la Película *</Text>
                        <TextInput
                            style={styles.input}
                            value={values.pelicula}
                            onChangeText={(text) => handleChange('pelicula', text)}
                            placeholder="Ej: Titanic"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Género *</Text>
                        <TextInput
                            style={styles.input}
                            value={values.genero}
                            onChangeText={(text) => handleChange('genero', text)}
                            placeholder="Ej: Drama, Acción, Comedia"
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Año de Estreno *</Text>
                        <TextInput
                            style={styles.input}
                            value={values.estreno}
                            onChangeText={(text) => handleChange('estreno', text)}
                            placeholder="Ej: 2023"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Calificación (1-10) *</Text>
                        <TextInput
                            style={styles.input}
                            value={values.calificacion}
                            onChangeText={(text) => handleChange('calificacion', text)}
                            placeholder="Ej: 8"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                        />
                    </View>

                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading
                                ? (isEditing ? 'Actualizando...' : 'Creando...')
                                : (isEditing ? 'Actualizar Película' : 'Crear Película')
                            }
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContainer: {
        flex: 1,
    },
    form: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 16,
        backgroundColor: '#fff',
        color: '#333',
    },
    button: {
        backgroundColor: '#3498db',
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonDisabled: {
        backgroundColor: '#bdc3c7',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});