"use client";

import { useState } from "react";
import Icon from "@mdi/react";
import { mdiArrowRight, mdiCheck, mdiArrowLeft } from "@mdi/js";
import FrenchCalendar from "./FrenchCalendar";
import { parsePhoneNumberWithError } from 'libphonenumber-js/mobile';

export default function DemoForm2({formIsValidFunc}: {formIsValidFunc: () => void}) {
    const [loading, setLoading] = useState(false);
    const [sendDatas, setSendDatas] = useState(false);
    const [showRdv, setShowRdv] = useState(false);
    const [part, setPart] = useState(1);
    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        company: ""
    });

    const [errors, setErrors] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        company: ""
    });

    // Vérification du format email
    const isValidEmail = (email: string) => {
        const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(email);
    };

    const handleChange = (e: any) => {
        const { id, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [id]: value
        }));

        // Validation en direct
        if (id === "email") {
            if (!value.trim()) {
                setErrors((prev) => ({ ...prev, email: "Ce champ est obligatoire." }));
            } else if (!isValidEmail(value)) {
                setErrors((prev) => ({ ...prev, email: "Format email invalide." }));
            } else {
                setErrors((prev) => ({ ...prev, email: "" }));
            }
            return;
        }

        // Validation en dire²ct
        if (id === "phone") {
            if (!value.trim()) {
                setErrors((prev) => ({ ...prev, phone: "Ce champ est obligatoire." }));
            } else if (!validatePhoneLive(value)) {
                setErrors((prev) => ({ ...prev, phone: "Format téléphone invalide." }));
            } else {
                setErrors((prev) => ({ ...prev, phone: "" }));
            }
            return;
        }

        // Effacer l’erreur au fur et à mesure
        setErrors((prev) => ({
            ...prev,
            [id]: value.trim() === "" ? "Ce champ est obligatoire." : ""
        }));
    };

    const handleSubmit = (e: any) => {
        setSendDatas(false);
        e.preventDefault();

        const newErrors: any = {};
        if (part === 1) {
            if (!form.firstname.trim()) newErrors.firstname = "Veuillez entrer votre prénom.";
            if (!form.lastname.trim()) newErrors.lastname = "Veuillez entrer votre nom.";
            if (!form.company.trim()) newErrors.company = "Veuillez entrer votre entreprise.";
        } else {
            if (!form.email.trim()) newErrors.email = "Veuillez entrer un email professionnel.";
            if (!form.phone.trim()) newErrors.phone = "Veuillez entrer votre numéro de téléphone.";
        }

        setErrors(newErrors);

        // Stop si erreurs
        if (Object.keys(newErrors).length > 0) return;

        const formIsValid = true; // Remplace par ta logique

        // Soumission OK
        if (formIsValid && part === 2) {
            console.log("Formulaire valide :", form);
            setLoading(true);
            const tel = parsePhoneNumberWithError(form.phone ?? "", "FR");
            setForm({ ...form, phone: tel?.number });
            
            // Simulation d'envoi API
            setTimeout(() => {
                formIsValidFunc();
                setLoading(false);
                setSendDatas(true);
                setShowRdv(true);
            }, 2000);
        } else {
            setPart(2);
        }
    };


    const validatePhoneLive = (input: string): string | null => {
        if (!input) return null;
        if (input.length < 2) return null;

        const cleaned = input.replace(/\s+/g, '').replace(/[^0-9+]/g, '');
        const digitsOnly = cleaned.replace(/\D/g, '');

        // 1. Préfixe valide
        const startsWithValidPrefix =
            cleaned.startsWith('06') ||
            cleaned.startsWith('07') ||
            cleaned.startsWith('+336') ||
            cleaned.startsWith('+337');

        if (!startsWithValidPrefix) {
            return `Désolé le ${input} ne nous permet pas de vous adresser votre code de validation par SMS. Merci de saisir un numéro de mobile valide pour que nous puissions vous adresser votre SMS de confirmation.`;
        }

        // 2. Blocage : chiffres répétitifs (00000000 à 99999999)
        for (let i = 0; i <= 9; i++) {
            if (digitsOnly.includes(`${i}`.repeat(8))) {
                return `Merci de saisir un numéro de mobile valide si vous souhaitez réellement recevoir cette offre d'assurance que tout le monde s'arrache.`;
            }
        }

        // 3. Blocage : motifs 0x0x0x0x (x de 1 à 9)
        for (let i = 1; i <= 9; i++) {
            const pattern = new RegExp(`(0${i}){4,}`); // ex: 01010101, 02020202...
            if (pattern.test(digitsOnly)) {
                return `Merci de saisir un numéro de mobile valide si vous souhaitez réellement recevoir cette offre d'assurance que tout le monde s'arrache.`;
            }
        }

        // 4. Séquence interdite : 12345678
        if (digitsOnly.includes('12345678')) {
            return `Merci de saisir un numéro de mobile valide si vous souhaitez réellement recevoir cette offre d'assurance que tout le monde s'arrache.`;
        }

        return null;
    }

    const handleChangePhone = (e: any) => {
        const value = e.target.value;

        // Autoriser uniquement les chiffres et un '+' au début
        let cleaned = value.replace(/[^0-9+]/g, '');

        let formattedPhone = '';

        // Appliquer un formatage en fonction de la longueur et du préfixe
        if ((cleaned.startsWith('+33') && cleaned.length === 13)) {
            formattedPhone = cleaned.replace(
                /(\+33)(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/,
                '$1 $2 $3 $4 $5 $6'
            );
        } else if ((cleaned.startsWith('+33') && cleaned.length === 12)) {
            formattedPhone = cleaned.replace(
                /(\+33)(\d{1})(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})?/,
                '$1 $2$3 $4 $5 $6 $7'
            );
        } else if ((cleaned.startsWith('33') && cleaned.length === 11)) {
            formattedPhone = cleaned.replace(
                /(33)(\d{1})(\d{2})(\d{2})(\d{2})(\d{2})/,
                '$1 $2 $3 $4 $5 $6'
            );
        } else if ((cleaned.startsWith('06') || cleaned.startsWith('07')) && cleaned.length === 10) {
            formattedPhone = cleaned.replace(
                /(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/,
                '$1 $2 $3 $4 $5'
            );
        } else {
            formattedPhone = cleaned;
        }

        setForm({ ...form, phone: formattedPhone });
        const error = validatePhoneLive(formattedPhone);
        if (error) {
            setErrors({ ...errors, phone: error });
            return;
        }
        setErrors({ ...errors, phone: '' });
    };

    const rollBack = () => {
        setPart(1);
    };

    return (
        <div className="">
            {(!showRdv && part === 1) && <form className="space-y-4 lg:space-y-6" onSubmit={handleSubmit}>
                {/* --- PRENOM --- */}
                <div>
                    <label htmlFor="firstname" className={`block text-xs font-medium mb-1 ml-1 ${errors.firstname ? "text-red-500" : "text-gray-700"}`}>
                        Prénom
                    </label>
                    <input
                        type="text"
                        id="firstname"
                        value={form.firstname}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg text-sm
                            focus:ring-2 focus:border-transparent outline-none transition-all
                            ${errors.firstname ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-slate-900"}
                        `}
                        placeholder="Jean"
                    />
                    {errors.firstname && (
                        <p className="text-red-500 text-xs mt-1 ml-1">{errors.firstname}</p>
                    )}
                </div>
                {/* --- NOM --- */}
                <div>
                    <label htmlFor="lastname" className={`block text-xs font-medium mb-1 ml-1 ${errors.lastname ? "text-red-500" : "text-gray-700"}`}>
                        Nom
                    </label>
                    <input
                        type="text"
                        id="lastname"
                        value={form.lastname}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg text-sm
                            focus:ring-2 focus:border-transparent outline-none transition-all
                            ${errors.lastname ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-slate-900"}
                        `}
                        placeholder="Dupont"
                    />
                    {errors.lastname && (
                        <p className="text-red-500 text-xs mt-1 ml-1">{errors.lastname}</p>
                    )}
                </div>
                {/* --- ENTREPRISE --- */}
                <div>
                    <label htmlFor="company" className={`block text-xs font-medium mb-1 ml-1 ${errors.company ? "text-red-500" : "text-gray-700"}`}>
                        Entreprise
                    </label>
                    <input
                        type="text"
                        id="company"
                        value={form.company}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg text-sm
                            focus:ring-2 focus:border-transparent outline-none transition-all
                            ${errors.company ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-slate-900"}
                        `}
                        placeholder="Votre Société"
                    />
                    {errors.company && (
                        <p className="text-red-500 text-xs mt-1 ml-1">{errors.company}</p>
                    )}
                </div>
                {/* --- BOUTON --- */}
                <button
                    type="submit"
                    disabled={loading ? true : false}
                    className={`w-full py-3.5 bg-[#FF451A] text-white font-medium rounded-lg shadow-lg
                               hover:bg-[#CC3715] hover:shadow-xl hover:-translate-y-1
                               transition-all duration-300 flex items-center justify-center gap-2 group ${loading ? "cursor-not-allowed opacity-80" : "cursor-pointer"} ${sendDatas ? "!bg-[#7ABB5C] hover:!bg-green-700/80" : ""}`}
                >
                    {loading && <span role="status">
                        <svg aria-hidden="true" className="w-6 h-6 text-neutral-tertiary animate-spin fill-brand" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#6e95c5ff" />
                        </svg>
                        <span className="sr-only">Loading...</span>
                    </span>}
                    {sendDatas && <Icon
                        path={mdiCheck}
                        size={1}
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    />}
                    {sendDatas ? "Demande envoyée" : ""}
                    {loading ? "Demande en cours d'envoi" : ""}
                    {!loading && !sendDatas ? "Demander une Démo" : ""}
                    {!loading && !sendDatas && <Icon
                        path={mdiArrowRight}
                        size={1}
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    />}
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">
                    Données sécurisées & RGPD Compliant
                </p>
            </form>}

            {(!showRdv && part === 2) && <form className="space-y-4 lg:space-y-6" onSubmit={handleSubmit}>
                {/* --- EMAIL --- */}
                <div>
                    <label htmlFor="email" className={`block text-xs font-medium mb-1 ml-1 ${errors.email ? "text-red-500" : "text-gray-700"}`}>
                        Email professionnel
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg text-sm
                            focus:ring-2 focus:border-transparent outline-none transition-all
                            ${errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-slate-900"}
                        `}
                        placeholder="jean@entreprise.com"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>
                    )}
                </div>
                {/* --- ENTREPRISE --- */}
                <div>
                    <label htmlFor="phone" className={`block text-xs font-medium mb-1 ml-1 ${errors.phone ? "text-red-500" : "text-gray-700"}`}>
                        Téléphone
                    </label>
                    <input
                        type="text"
                        id="phone"
                        value={form.phone}
                        onChange={handleChangePhone}
                        required
                        className={`w-full px-4 py-3 bg-gray-50 border rounded-lg text-sm
                            focus:ring-2 focus:border-transparent outline-none transition-all
                            ${errors.phone ? "border-red-500 focus:ring-red-400" : "border-gray-200 focus:ring-slate-900"}
                        `}
                        placeholder="Numéro de téléphone"
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>
                    )}
                </div>
                <div className="flex justify-between gap-3">
                    <span onClick={rollBack} className="cursor-pointer flex items-center justify-center gap-2 flex-shrink-0 bg-gray-50 hover:border-slate-300 duration-300 ease-in-out w-14 lg:w-12 border-slate-200 border rounded-lg">
                        <Icon
                            path={mdiArrowLeft}
                            className="w-5 h-5 group-hover:translate-x-1 text-stone-600 transition-transform"
                        />
                    </span>
                    {/* --- BOUTON --- */}
                    <button
                        type="submit"
                        disabled={loading ? true : false}
                        className={`w-full py-3.5 bg-[#FF451A] text-white font-medium rounded-lg shadow-lg
                                   hover:bg-[#CC3715] hover:shadow-xl hover:-translate-y-1
                                   transition-all duration-300 flex items-center justify-center gap-2 group ${loading ? "cursor-not-allowed opacity-80" : "cursor-pointer"} ${sendDatas ? "!bg-[#7ABB5C] hover:!bg-green-700/80" : ""}`}
                    >
                        {loading && <span role="status">
                            <svg aria-hidden="true" className="w-6 h-6 text-neutral-tertiary animate-spin fill-brand" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="#6e95c5ff" />
                            </svg>
                            <span className="sr-only">Loading...</span>
                        </span>}
                        {sendDatas && <Icon
                            path={mdiCheck}
                            size={1}
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        />}
                        {sendDatas ? "Terminé" : ""}
                        {loading ? "Veuillez patienter..." : ""}
                        {!loading && !sendDatas ? "Continuer" : ""}
                        {!loading && !sendDatas && <Icon
                            path={mdiArrowRight}
                            size={1}
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        />}
                    </button>
                </div>
                <p className="text-xs text-center text-gray-400 mt-4">
                    Données sécurisées & RGPD Compliant
                </p>
            </form>}

            {showRdv && <FrenchCalendar form={form} />}
        </div>
    );
}
