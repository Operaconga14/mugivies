export function Button({
    className,
    name,
}: {
    className?: string;
    name?: string;
}) {
    return (
        <>
            <button className={className}>{name}</button>
        </>
    );
}

export function IconButton({
    className,
    icon,
    name,
}: {
    className: string;
    icon: string;
    name: string;
}) {}
