export default function StatCard({
    title,
    value,
    icon
}) {

    return (

        <div className="stat-card">

            <i className={`bi ${icon}`}></i>

            <h3>{value}</h3>

            <p>{title}</p>

        </div>

    );

}