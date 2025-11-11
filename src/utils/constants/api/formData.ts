export const setFormValues = (formData: any, setValue: any) => {
    Object.entries(formData).forEach(([name, value]) => {
        try {
            setValue(name as any, value);
        } catch (error) {
            console.error(`Error setting field: ${name}`, error);
        }
    });
};

export const prepareFormData = (payload: { [s: string]: unknown; } | ArrayLike<unknown>) => {
    const formData = new FormData();
    if (!payload) return null;
    Object.entries(payload)?.forEach(([name, value]: any) => {
        value && formData.append(name, value);
    });
    return formData;
};
