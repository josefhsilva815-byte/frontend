import { useCallback, useEffect, useState } from "react";

export function useAutoRefresh(fetchFunction) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const refresh = useCallback(async () => {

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

    }, [fetchFunction]);

    useEffect(() => {

        refresh();

        const interval = setInterval(() => {
            refresh();
        }, Number(import.meta.env.VITE_REFRESH_INTERVAL || 5000));

        return () => clearInterval(interval);

    }, [refresh]);

    return {
        data,
        loading,
        error,
        refresh
    };

}