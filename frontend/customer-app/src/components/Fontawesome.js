export default function Fontawesome({ type = "solid", icon = "user", size = 16 }) {
    return (
        <i className={`fa-${type} fa-${icon}`} style={{
            fontSize: size
        }}></i>
    );
}