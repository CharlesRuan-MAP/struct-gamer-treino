export default function Caixa({ children }: { children: React.ReactNode }) {
    return (
        <div className="p-5 bg-red-500">
            {children}
        </div>
    );
}

