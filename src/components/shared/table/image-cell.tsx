
export default function ImageCell({ image }: { image: string }) {
    return (
        <img src={image} className="w-10 h-10 rounded-full object-cover" />
    )
}
