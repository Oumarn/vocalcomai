import Link from 'next/link';

export default function AppFooter() {
    return (
        <>
            <footer className="py-8 lg:py-6 text-slate-800 border-slate-200 border-t-[1px]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
                        <p className="text-xs">© 2025 Vocalcom.ai. Tous droits réservés.</p>
                        <div className="flex flex-col md:flex-row w-full md:w-auto items-center gap-6">
                            <Link target="_blank" href="https://www.vocalcom.com/fr/mentions-legales/" className="text-xs hover:underline hover:duration-300 hover:ease-linear hover:text-stone-700 hover:text-vocal-primary">Mentions Légales</Link>
                            <Link target="_blank" href="https://www.vocalcom.com/fr/politique-de-confidentialite/" className="text-xs hover:underline hover:duration-300 hover:ease-linear hover:text-stone-700 hover:text-vocal-primary">Politique de Confidentialité</Link>
                            <Link target="_blank" href="https://www.vocalcom.com/fr/politique-cookies/" className="text-xs hover:underline hover:duration-300 hover:ease-linear hover:text-stone-700 hover:text-vocal-primary">Cookies</Link>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    );
}