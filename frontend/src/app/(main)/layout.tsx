import Footer from "../components/Footer";
import Header from "../components/Header";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-w-0 w-full flex-1 flex-col">
            <Header />

            <main className="min-w-0 w-full flex-1">{children}</main>

            <Footer />
        </div>
    );
}
