
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const configurations = {
    cupboardOne: {
        title: "Editar item - Armário 1",
        get: (id) => `/cupboardOne/id/${encodeURIComponent(id)}`,
        update: (id) => `/cupboardOne/update/${encodeURIComponent(id)}`,
        fields: [
            { name: "instrutor_id", label: "ID do instrutor", type: "number", required: true },
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "quantidade", label: "Quantidade", type: "number", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
            { name: "categoria", label: "Categoria", type: "select", options: ["material", "equipamento", "outros"] },
            { name: "data_fabricacao", label: "Data de fabricação", type: "date", required: true },
            { name: "data_validade", label: "Data de validade", type: "date" },
        ],
    },

    cupboardTwo: {
        title: "Editar item - Armário 2",
        get: (id) => `/cupboardTwo/id/${encodeURIComponent(id)}`,
        update: (id) => `/cupboardTwo/update/${encodeURIComponent(id)}`,
        fields: [
            { name: "instrutor_id", label: "ID do instrutor", type: "number", required: true },
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "quantidade", label: "Quantidade", type: "number", required: true },
            { name: "descricao", label: "Descrição", type: "textarea" },
            { name: "categoria", label: "Categoria", type: "select", options: ["material", "equipamento", "outros"] },
            { name: "data_fabricacao", label: "Data de fabricação", type: "date", required: true },
            { name: "data_validade", label: "Data de validade", type: "date" },
        ],
    },

    instructors: {
        title: "Editar instrutor",
        get: (id) => `/instructors/id/${encodeURIComponent(id)}`,
        update: (id) => `/instructors/update/${encodeURIComponent(id)}`,
        fields: [
            { name: "nome", label: "Nome", type: "text", required: true },
            { name: "email", label: "E-mail", type: "email", required: true },
            { name: "senha", label: "Nova senha (opcional)", type: "password" }
        ]
    },

    materials_used: {
        title: "Editar utilização",
        get: (id) => `/materials_used/id/${encodeURIComponent(id)}`,
        update: (id) => `/materials_used/update/${encodeURIComponent(id)}`,
        fields: [
            { name: "instrutor_id", label: "ID do instrutor", type: "number", required: true },
            { name: "item_id", label: "ID do item", type: "number", required: true },
            { name: "quantidade", label: "Quantidade", type: "number", required: true },
            { name: "disciplina", label: "Disciplina", type: "text", required: true },
            { name: "observacao", label: "Observação", type: "textarea" },
            { name: "turma", label: "Turma", type: "text", required: true },
            { name: "turno", label: "Turno", type: "select", options: ["manha", "tarde", "noite"] }
        ]
    }
};

function EditRecord() {
    const { resource, id } = useParams();
    const navigate = useNavigate();

    const config = configurations[resource];

    const [form, setForm] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    /* useEffect(() => {
        async function loadRecord() {
            if (!config) {
                setError("Tipo de registro inválido.");
                setLoading(false);
                return;
            }

            try {
                const response = await api.get(config.get(id));

                const record = Array.isArray(response.data)
                    ? response.data[0]
                    : response.data?.data ?? response.data;

                if (!record) {
                    throw new Error("Registro não encontrado.");
                }

                const values = {};

                config.fields.forEach((field) => {
                    let value = record[field.name] ?? "";

                    // Inputs date precisam receber YYYY-MM-DD.
                    if (field.type === "date" && value) {
                        value = String(value).slice(0, 10);
                    }

                    // Evita valores inválidos no input date.
                    if (
                        field.type === "date" &&
                        value &&
                        !/^\d{4}-\d{2}-\d{2}$/.test(value)
                    ) {
                        value = "";
                    }

                    values[field.name] = value;
                });

                setForm(values);
            } catch (err) {
                setError("Não foi possível carregar o registro.");
            } finally {
                setLoading(false);
            }
        }

        loadRecord();
    }, [resource, id]); */

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");

            const payload = {};

            config.fields.forEach((field) => {
                const value = form[field.name];

                // Senha vazia não será enviada.
                if (field.name === "senha" && !value) return;

                // Campos numéricos são convertidos.
                if (
                    ["instrutor_id", "item_id", "quantidade"].includes(field.name)
                ) {
                    payload[field.name] = value === "" ? null : Number(value);
                    return;
                }

                // Preserva o valor atual quando a validade está vazia.
                if (field.name === "data_validade" && !value) return;

                payload[field.name] = value;
            });

            await api.put(config.update(id), payload);

            alert("Registro atualizado com sucesso!");

            navigate(-1);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Não foi possível atualizar o registro."
            );
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <p className="text-center mt-5">Carregando registro...</p>;
    }

    if (!config) {
        return <p className="text-danger mt-4">{error}</p>;
    }

    return (
        <main className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">{config.title}</h2>
                    <p className="text-muted">
                        Altere as informações do registro selecionado.
                    </p>
                </div>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                    type="button"
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Voltar
                </button>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    {error && (
                        <div className="alert alert-danger">{error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {config.fields.map((field) => (
                                <div className="col-md-6 mb-3" key={field.name}>
                                    <label className="form-label fw-semibold">
                                        {field.label}
                                    </label>

                                    {field.type === "textarea" ? (
                                        <textarea
                                            className="form-control"
                                            name={field.name}
                                            value={form[field.name] ?? ""}
                                            onChange={handleChange}
                                            rows="3"
                                            required={field.required}
                                        />
                                    ) : field.type === "select" ? (
                                        <select
                                            className="form-select"
                                            name={field.name}
                                            value={form[field.name] ?? ""}
                                            onChange={handleChange}
                                            required={field.required}
                                        >
                                            <option value="">Selecione</option>

                                            {field.options.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    ) : (
                                        <input
                                            className="form-control"
                                            type={field.type}
                                            name={field.name}
                                            value={form[field.name] ?? ""}
                                            onChange={handleChange}
                                            required={field.required}
                                            min={field.type === "number" ? "0" : undefined}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="d-flex justify-content-end gap-2 mt-3">
                            <button
                                type="button"
                                className="btn btn-light"
                                onClick={() => navigate(-1)}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                {saving ? "Salvando..." : "Salvar alterações"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}

export default EditRecord;