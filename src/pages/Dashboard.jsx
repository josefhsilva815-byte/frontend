import { useEffect, useState } from "react";

import StatCard from "../components/dashboard/StatCard";

import { cupboardOneService, cupboardTwoService }
    from "../services/cupboardService";

import { instructorService }
    from "../services/instructorService";

import { materialsService }
    from "../services/materialsService";

export default function Dashboard() {

    const [stats, setStats] = useState({
        items: 0,
        quantity: 0,
        instructors: 0,
        materials: 0
    });

    const loadData = async () => {

        try {

            const [
                cupboardOne,
                cupboardTwo,
                instructors,
                materials
            ] = await Promise.all([

                cupboardOneService.getAll(),
                cupboardTwoService.getAll(),
                instructorService.getAll(),
                materialsService.getAll()

            ]);

            const items = [
                ...cupboardOne,
                ...cupboardTwo
            ];

            const quantity = items.reduce(
                (total, item) =>
                    total + Number(item.quantidade || 0),
                0
            );

            setStats({

                items: items.length,

                quantity,

                instructors: instructors.length,

                materials: materials.length

            });

        } catch (error) {

            console.error("Erro ao carregar Dashboard:", error);

        }

    };

    useEffect(() => {

        loadData();

        const interval = setInterval(loadData, 5000);

        return () => clearInterval(interval);

    }, []);

    return (

        <div>

            <h2 className="mb-4">Visão geral</h2>

            <div className="row g-3">

                <div className="col-12 col-sm-6 col-xl-3">
                    <StatCard
                        title="Itens cadastrados"
                        value={stats.items}
                        icon="bi-box-seam"
                    />
                </div>

                <div className="col-12 col-sm-6 col-xl-3">
                    <StatCard
                        title="Unidades em estoque"
                        value={stats.quantity}
                        icon="bi-stack"
                    />
                </div>

                <div className="col-12 col-sm-6 col-xl-3">
                    <StatCard
                        title="Instrutores"
                        value={stats.instructors}
                        icon="bi-people"
                    />
                </div>

                <div className="col-12 col-sm-6 col-xl-3">
                    <StatCard
                        title="Materiais utilizados"
                        value={stats.materials}
                        icon="bi-clipboard-check"
                    />
                </div>

            </div>

        </div>

    );

}