import { useState, useEffect } from 'react';

const API_URL = 'https://retoolapi.dev/vmJ8AL/peliculas';

export const usePeliculas = () => {
    const [peliculas, setPeliculas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // GET - Obtenemos todas las películas
    const obtenerPeliculas = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            setPeliculas(data);
        } catch (err) {
            setError(err.message);
            console.error('Error al obtener películas:', err);
        } finally {
            setLoading(false);
        }
    };

    // POST - Creamos nueva película
    const crearPelicula = async (nuevaPelicula) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(nuevaPelicula),
            });

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            const peliculaCreada = await response.json();
            setPeliculas(prev => [...prev, peliculaCreada]);
            return peliculaCreada;
        } catch (err) {
            setError(err.message);
            console.error('Error al crear película:', err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // PUT - Actualizamos película existente
    const actualizarPelicula = async (id, peliculaActualizada) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(peliculaActualizada),
            });

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            const peliculaActualizadaResponse = await response.json();
            setPeliculas(prev =>
                prev.map(pelicula =>
                    pelicula.id === id ? peliculaActualizadaResponse : pelicula
                )
            );
            return peliculaActualizadaResponse;
        } catch (err) {
            setError(err.message);
            console.error('Error al actualizar película:', err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // DELETE - Eliminamos película
    const eliminarPelicula = async (id) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            setPeliculas(prev => prev.filter(pelicula => pelicula.id !== id));
        } catch (err) {
            setError(err.message);
            console.error('Error al eliminar película:', err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Hook personalizado para cargar datos al montar el componente
    useEffect(() => {
        obtenerPeliculas();
    }, []);

    return {
        peliculas,
        loading,
        error,
        obtenerPeliculas,
        crearPelicula,
        actualizarPelicula,
        eliminarPelicula,
    };
};