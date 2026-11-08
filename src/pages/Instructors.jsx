import { useCallback, useState } from "react";
import DataTable from "../components/tables/DataTable";
import { instructorService } from "../services/instructorService.js";
import { useAutoRefresh } from "../hooks/useAutoRefresh";

export default function CupboardOne() {
    const loader = useCallback(
        () => instructorService.getAll(),
        []
    );

    const {
        data,
        loading,
        error
    } = useAutoRefresh(loader);

    const columns = [
        { key: "id", label: "ID" },
        { key: "nome", label: "Nome" },
        { key: "email", label: "Email" }
    ];

    return (
        <div>
            <h2 className="mb-4">Armário 1</h2>
            <div className="card border-0 shadow-sm p-3">
                <DataTable
                    columns={columns}
                    data={data}
                    loading={loading}
                    error={error}
                />
            </div>
        </div>
    );
}