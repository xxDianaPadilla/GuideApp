import { useState } from 'react';

export const useForm = (initialState = {}) => {
    const [values, setValues] = useState(initialState);

    const handleChange = (name, value) => {
        setValues({
            ...values,
            [name]: value,
        });
    };

    const reset = (newInitialState = initialState) => {
        setValues(newInitialState);
    };

    const setFormValues = (newValues) => {
        setValues(newValues);
    };

    return {
        values,
        handleChange,
        reset,
        setFormValues,
    };
};