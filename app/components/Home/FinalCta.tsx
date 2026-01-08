"use client";
import Icon from '@mdi/react';
import { mdiChevronRight } from '@mdi/js';

export default function SimpleCta() {
    return (
        <section className="max-w-7xl mx-auto lg:w-[96%] xl:w-auto py-24 bg-[#f9f8f5] lg:rounded-3xl lg:mb-10">
            <div className="px-6 text-center">
                <h2 className="text-3xl font-semibold mb-6 text-slate-900 tracking-tight">
                    Simplifiez votre centre de contact avec Vocalcom AI
                </h2>
                <p className="text-slate-500 mb-10 font-light max-w-xl mx-auto">
                    Passez à une plateforme unifiée, intelligente et évolutive pour offrir une expérience client fluide, rapide et efficace 24/7, tout en réduisant les coûts.
                </p>
                <a
                    href="#demo"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF451A] duration-300 hover:ease-linear hover:bg-[#CC3715] text-white font-semibold rounded-lg transition-colors"
                >
                    Découvrir la démo <Icon path={mdiChevronRight} className="w-5 h-5" />
                </a>
            </div>
        </section>
    );
}
