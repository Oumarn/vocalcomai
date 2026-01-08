"use client";

import Icon from '@mdi/react';
import { mdiCheck } from '@mdi/js';
import DemoForm2 from '../forms/DemoForm2';
import { useState } from 'react';

export default function HeroHome() {
    const [showRdv, setShowRdv] = useState(false);
    const formIsValidFunc = () => setShowRdv(true); 
    return (
        <>
            <section className="relative bg-hero pt-32 pb-20 lg:pt-30 lg:pb-26 xl:pb-24 overflow-hidden">
                <div className="absolute inset-0 skew-y-0 bg-[#e3eef3] opacity-50 text-black transform origin-top-left z-0"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 2xl:px-0 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <div className="space-y-6">
                        <div className="reveal-up inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-black/20 backdrop-blur-md shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
                            <span className="text-[10px] lg:text-[12px] uppercase font-semibold tracking-wider">Ai-Powered Contact Center Platform</span>
                        </div>

                        <h1 className="reveal-up delay-100 text-[42px] sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1]">
                            Plateforme de centre de contact unifiée et native IA
                        </h1>

                        <p className="reveal-up delay-200 text-black sm:text-lg lg:text-xl font-light max-w-lg leading-relaxed">
                            Vocalcom booste la croissance, la fidélité client et la productivité des collaborateurs tout en réduisant les coûts.
                        </p>

                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="mt-0.5 bg-blue-500/30 p-1 rounded-full w-6 h-6 flex items-center justify-center">
                                    <Icon path={mdiCheck} size={1} className="w-2 h-2 text-white"></Icon>
                                </div>
                                <span className="text-md lg:text-lg font-light">Automatisez la résolution des demandes grâce aux agents IA</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-0.5 bg-blue-500/30 p-1 rounded-full w-6 h-6 flex items-center justify-center">
                                    <Icon path={mdiCheck} size={1} className="w-2 h-2 text-white"></Icon>
                                </div>
                                <span className="text-md lg:text-lg font-light">Optimisez vos coûts opérationnels</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-0.5 bg-blue-500/30 p-1 rounded-full w-6 h-6 flex items-center justify-center">
                                    <Icon path={mdiCheck} size={1} className="w-2 h-2 text-white"></Icon>
                                </div>
                                <span className="text-md lg:text-lg font-light">Décuplez l’efficacité de vos équipes</span>
                            </li>
                        </ul>
                    </div>


                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl animate-slide-in w-full max-w-md lg:max-w-full mx-auto lg:mr-0 border border-gray-100/50" id="demo">
                        {!showRdv && <div className="mb-6">
                            <h3 className="text-xl text-slate-700 font-semibold mb-2 tracking-tight md:text-center">Obtenir une démo personnalisée</h3>
                            <p className="text-xs text-slate-600 mb-6 md:text-center">Découvrez comment réduire vos coûts de 30% en 30 jours.</p>
                        </div>}

                        <DemoForm2 formIsValidFunc={formIsValidFunc} />
                    </div>
                </div>
            </section>

        </>
    );
}