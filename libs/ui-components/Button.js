export default function Button({ children, ...props }) {
    return <button {...props} style={{ padding: '8px 16px', borderRadius: '4px', background: '#0070f3', color: '#fff', border: 'none' }}>{children}</button>;
}