import { useState, useEffect } from "react";

export function useLocalStorage<T>(
    key: string,
    initialValue: T,
    parse: (value:string) => T,
    serialize: (value: T) => string 
) {
    const [value, setValue] = useState<T>(() => {
        try {
            const savedValue = localStorage.getItem(key);

            if (savedValue === null) {
                return initialValue;
            }

            return parse(savedValue);
        } catch {
           return initialValue
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, serialize(value));
        } catch (error) {
            console.error("Ошибка сохранения:", error);
        }
    }, [key, value, serialize]);

    return [value, setValue] as const;
}