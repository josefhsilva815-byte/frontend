
import RowActions from "./RowActions";

function DataTable({ data = [], columns = [], onEdit, onDelete }) {
    return (
        <div className="table-responsive">
            <table className="table table-hover align-middle">
                <thead className="table-light">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>{column.label}</th>
                        ))}

                        <th className="text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length > 0 ? (
                        data.map((item, index) => (
                            <tr key={item.id ?? index}>
                                {columns.map((column) => (
                                    <td key={column.key}>
                                        {column.render
                                            ? column.render(item)
                                            : item[column.key] ?? "-"}
                                    </td>
                                ))}

                                <td>
                                    <RowActions
                                        onEdit={() => onEdit(item)}
                                        onDelete={() => onDelete(item)}
                                    />
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length + 1}
                                className="text-center py-4"
                            >
                                Nenhum registro encontrado.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;