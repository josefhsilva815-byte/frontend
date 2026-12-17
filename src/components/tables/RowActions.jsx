
function RowActions({ onEdit, onDelete }) {
    return (
        <div className="d-flex gap-2">
            <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={onEdit}
                title="Editar"
            >
                <i className="bi bi-pencil-square"></i>
            </button>

            <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={onDelete}
                title="Excluir"
            >
                <i className="bi bi-trash"></i>
            </button>
        </div>
    );
}

export default RowActions;