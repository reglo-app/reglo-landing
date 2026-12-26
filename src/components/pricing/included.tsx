import { Tick02Icon } from "@hugeicons/core-free-icons";

import { INCLUDED, SETUP_PRICE } from "@/components/pricing/plans";
import { Icon } from "@/components/ui/icon";

/** What every plan contains, then the setup as a quiet line below. */
export function Included() {
    return (
        <>
            <div className="mt-3 rounded-3xl bg-green-100 p-5 sm:p-6 lg:mt-4 lg:p-8 xl:rounded-4xl xl:p-9">
                <h3 className="font-display text-xl leading-tight font-black uppercase lg:text-[1.625rem]">
                    Compris dans toutes les formules
                </h3>
                <dl className="mt-5 -mb-3.5 grid gap-x-10 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3">
                    {INCLUDED.map(({ name, detail }) => (
                        <div
                            key={name}
                            className="relative border-t border-brand-teal/15 py-3.5 pl-9"
                        >
                            <dt className="text-lg leading-snug font-semibold tracking-[-0.01em] lg:text-xl">
                                <Icon
                                    icon={Tick02Icon}
                                    strokeWidth={2.5}
                                    className="absolute left-0 size-6 lg:mt-0.5"
                                />
                                {name}
                            </dt>
                            <dd className="text-green-600">{detail}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <p className="mt-8 text-center leading-normal text-balance text-green-600 lg:mt-10">
                Mise en route à {SETUP_PRICE}&nbsp;€ HT, une seule fois&nbsp;:
                création de votre espace, import de vos fichiers Excel et
                formation à distance.
            </p>
        </>
    );
}
