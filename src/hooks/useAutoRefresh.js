import { useCallback, useEffect, useState } from "react";

export function useAutoRefresh(fetchFunction) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const refresh = useEffect(() => {
        async function carregar() {
            try {
                const response = await fetchFunction();
                setData(response);
                setError(null);
            } catch (err) {
                setError(
                    err.response?.data?.error ||
                    err.message
                );
            } finally {
                setLoading(false);
            }
        }

        carregar()
    }, []);

    return {
        data,
        loading,
        error,
    };
}