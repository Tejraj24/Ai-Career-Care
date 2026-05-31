type CardProps = {
    title: string;
    description: string;
};

export default function Card({
    title,
    description,
}: CardProps) 
{
    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <h2 className="text-xl font-semibold">
                {title}
            </h2>
            <p className="text-gray-400 mt-2">
                {description}
            </p>

        </div>
    )
}