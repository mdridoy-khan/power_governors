
export default function NotFound({ className, text }: { className?: string, text?: string }) {
    return (
        <div>
            <img src="/images/not-found.png" className={className} />
            <h1 className="text-center text-2xl font-semibold">{text ?? "Not Found"}</h1>
        </div>
    )
}
