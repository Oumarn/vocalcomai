export default function AppHeader() {
    return (
        <>
            <header className="fixed top-4 left-0 right-0 z-50 px-4">
                <div className="max-w-7xl mx-auto glass-panel !bg-white/90 !border-slate-200/50 rounded-2xl px-5 py-3 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2">
                        <img src="/assets/logo-vocalcom.svg" alt="logo_vocalcom" className='w-40 lg:w-48 xl:w-42' />
                    </div>

                    <a href="#demo" className="px-4 py-3 text-center rounded-lg xl:font-bold lg:rounded-xl lg:text-sm bg-[#FF451A] text-white text-xs font-medium hover:bg-[#CC3715] transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                        Commencer
                    </a>
                </div>
            </header>
        </>
    );
}