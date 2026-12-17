export default function Caixa({ children }: { children: React.ReactNode }) {
    return (
        <div className="p-2 bg-gray-300">
            {children}
        </div>
    );
}

