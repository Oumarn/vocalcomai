"use client";
import { mdiLightningBolt, mdiRobot, mdiViewDashboard, mdiChartBar } from '@mdi/js';
import Icon from '@mdi/react';

export default function BenefitsGridSimple() {
    const benefits = [
        {
            icon: mdiLightningBolt,
            title: "Déploiement Éclair",
            description: "Déployez vos flux vocaux et digitaux en quelques jours grace à notre platforme IA First."
        },
        {
            icon: mdiRobot,
            title: "Vocalcom IA Agentique",
            description: "Vocalcom vous permet de créer des agents IA capables de comprendre, de raisonner, d’agir et d’apprendre de manière autonome et adaptatifs."
        },
        {
            icon: mdiViewDashboard,
            title: "Omnicanal",
            description: "Voix, Email, Chat, WhatsApp et Messenger dans une seule interface unifiée."
        },
        {
            icon: mdiChartBar,
            title: "Analytics 360",
            description: "Suivez vos KPIs en temps réel avec des dashboards clairs et personnalisables."
        }
    ];

    return (
        <section className="py-16 lg:pt-14 bg-[#f9f8f5]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12 flex flex-col gap-2">
                    <span className="text-gradient font-medium lg:font-bold uppercase tracking-wider text-gray-400">Pourquoi nous choisir</span>
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Une plateforme unique, des opportunités illimitées</h2>
                    {/* <p className="">Avec plus de 1 200 clients dans plus de 47 pays, Vocalcom impose comme l'un des leaders du marché des solutions de centre de contact AI-First et de l'expérience client omnicanale</p> */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {benefits.map((b, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-4">
                                <Icon path={b.icon} className="w-6 h-6 text-[#24B7C3]" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{b.title}</h3>
                            <p className="text-sm text-gray-500">{b.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
