export type Step = {
    title: string;
    text: string;
    tags: readonly string[];
};

export const STEPS: readonly Step[] = [
    {
        title: "Diagnostic",
        text: "Tout part d’un bon état des lieux. Nos experts se déplacent chez vous pour auditer votre démarche QHSE et identifier vos priorités.",
        tags: ["Sur site", "Quatre domaines QHSE"],
    },
    {
        title: "Formation",
        text: "Formez vos équipes en continu avec nos formations en ligne, à suivre à leur rythme.",
        tags: ["En ligne", "À votre rythme"],
    },
    {
        title: "Mise en œuvre",
        text: "Passez à l’action avec un plan clair, déployé directement sur la plateforme.",
        tags: ["Un responsable", "Une échéance"],
    },
    {
        title: "Suivi",
        text: "Suivez vos progrès sur la plateforme. Une question, un blocage\u00a0? Nos experts restent à vos côtés.",
        tags: ["Veille réglementaire", "Experts disponibles"],
    },
];
