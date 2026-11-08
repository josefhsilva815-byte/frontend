import { useCallback, useState } from "react";
import DataTable from "../components/tables/DataTable";
import { materialsService } from "../services/materialsService.js";
import { useAutoRefresh } from "../hooks/useAutoRefresh";
export default function CupboardOne() {
    const loader = useCallback(
        () => materialsService.getAll(),
        []
    );

    const {
        data,
        loading,
        error
    } = useAutoRefresh(loader);

    const columns = [
        { key: "id", label: "ID" },
        { key: "instrutor", label: "Nome" },
        { key: "nome", label: "Item" },
        { key: "quantidade", label: "Quantidade" },
        { key: "disciplina", label: "Disciplina" },
        { key: "observacao", label: "Observação" },
        { key: "turma", label: "Turma" },
        { key: "turno", label: "Turno" },
        { key: "criado_em", label: "Criado Em" }
    ];
    return (
        <div>
            <h2 className="mb-4">Materiais Utilizados</h2>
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