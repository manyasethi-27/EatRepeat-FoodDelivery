import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4 relative">
            <div className="absolute top-4 left-4 md:top-8 md:left-8">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary font-heading">
                    <span className="text-2xl">🍔</span> FoodDelivery
                </Link>
            </div>
            {children}
        </div>
    );
}
