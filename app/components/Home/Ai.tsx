import { mdiPhone, mdiRobot, mdiAccountGroup, mdiSync, mdiChartLine } from "@mdi/js";
import Icon from "@mdi/react";
import Link from "next/link";

export default function AIFirst() {
    return (
        <section className="max-w-7xl w-[94%] lg:w-[96%] xl:w-auto rounded-3xl py-10 md:py-14 lg:border-slate-100 lg:border lg:p-6 xl:p-8 2xl:p-12 mb-10 mx-auto px-3.5 section-hero">
            <div className="grid grid-cols-1 gap-6 !bg-white/50 lg:!bg-white/70 rounded-2xl px-5 pt-7 pb-9 lg:px-6 xl:px-8 2xl:px-10">
                <div className="mb-4 lg:mb-6">
                    <h2 className="text-3xl md:text-4xl md:text-center font-semibold mt-3 text-slate-900 tracking-tight">L’IA au centre de l’expérience client et de l’automatisation.</h2>
                    <p className="text-[15px] md:text-center mt-3 text-slate-900 tracking-tight"> L’objectif : offrir une expérience client plus rapide et plus personnalisée, tout en augmentant l’efficacité des agents humains et en réduisant les coûts.</p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="bg-white lg:col-span-2 rounded-2xl p-4 lg:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-[#24B7C3]/60 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Icon path={mdiPhone} className="w-6 h-6 lg:w-5 lg:h-5 text-black/80" />
                            </div>
                            <p className="text-sm md:text-[15px] lg:text-[16px] xl:text-xl text-slate-800 leading-relaxed max-w-md">L’IA devient le premier point de contact client, via les chatbots, voicebots, canaux de messagerie et le routage intelligent.</p>
                        </div>
                    </div>
                    <div className="bg-white lg:col-span-2 xl:col-span-1 rounded-2xl p-4 lg:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-[#24B7C3]/60 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Icon path={mdiRobot} className="w-6 h-6 lg:w-5 lg:h-5 text-black/80" />
                            </div>
                            <p className="text-sm md:text-[15px] lg:text-[16px] text-slate-800 leading-relaxed max-w-md">Elle gère de façon autonome les demandes courantes, avec une escalade fluide et intelligente vers des agents humains uniquement lorsque nécessaire.</p>
                        </div>
                    </div>
                    <div className="bg-white lg:col-span-2 xl:col-span-1 rounded-2xl p-4 lg:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-[#24B7C3]/60 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Icon path={mdiAccountGroup} className="w-6 h-6 lg:w-5 lg:h-5 text-black/80" />
                            </div>
                            <p className="text-sm md:text-[15px] lg:text-[16px] text-slate-800 leading-relaxed max-w-md">L’IA augmente la performance des agents humains, en leur apportant des suggestions en temps réel, des synthèses automatiques, des indicateurs de sentiment et des workflows automatisés.</p>
                        </div>
                    </div>
                    <div className="bg-white lg:col-span-2 rounded-2xl p-4 lg:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-[#24B7C3]/60 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Icon path={mdiSync} className="w-6 h-6 lg:w-5 lg:h-5 text-black/80" />
                            </div>
                            <p className="text-sm md:text-[15px] lg:text-[16px] text-slate-800 leading-relaxed">Elle unifie l’ensemble des interactions — voix, chat, email et messagerie — au sein d’un système intelligent unique, capable de mémoriser le contexte client et de personnaliser chaque réponse.</p>
                        </div>
                    </div>
                    <div className="bg-white md:col-span-2 lg:col-span-4 xl:col-span-2 rounded-2xl p-4 lg:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-[#24B7C3]/60 border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Icon path={mdiChartLine} className="w-6 h-6 lg:w-5 lg:h-5 text-black/80" />
                            </div>
                            <p className="text-sm md:text-[15px] lg:text-[16px] text-slate-800 leading-relaxed">Quality Monitoring : l’IA analyse 100 % de vos échanges clients sur tous les canaux, pour mesurer la satisfaction, identifier les points d’attention et mieux comprendre ce qui compte vraiment pour vos clients.</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end">
                    <Link href="#demo" className="px-4 py-3 text-center rounded-lg 2xl:text-[17px] bg-[#FF451A] text-white text-sm font-bold hover:bg-[#CC3715] transition-all hover:shadow-lg transform hover:-translate-y-0.5">Demander une démo</Link>
                </div>
            </div>
        </section>
    );
}
