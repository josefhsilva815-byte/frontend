import { NavLink } from "react-router-dom";

export default function Sidebar() {

    const links = [
        { path: "/", label: "Visão geral", icon: "bi-grid" },
        { path: "/cupboard-one", label: "Armário 1", icon: "bi-box-seam" },
        { path: "/cupboard-two", label: "Armário 2", icon: "bi-boxes" },
        { path: "/instructors", label: "Instrutores", icon: "bi-people" },
        { path: "/materials-used", label: "Materiais utilizados", icon: "bi-clipboard-check" }
    ];

    return (

        <aside className="sidebar">

            <h4 className="brand">
                <i className="bi bi-boxes"></i>
                Stock Manager
            </h4>

            <nav>

                {links.map(link => (

                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={({ isActive }) =>
                            isActive ? "side-link active" : "side-link"
                        }
                    >

                        <i className={`bi ${link.icon}`}></i>

                        {link.label}

                    </NavLink>

                ))}

            </nav>

        </aside>

    );

}