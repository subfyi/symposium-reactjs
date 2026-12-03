import {useMemo} from 'react';
import {useFreeFetch} from 'react-admin-base';
import {LanguageProvider as BootstrapLanguageProvider} from 'react-admin-base-bootstrap';

function useLanguage(language) {
    const [messages] = useFreeFetch(language && language.url);
    return messages || {};
}

export default function LanguageProvider({children}) {
    const [languages] = useFreeFetch('/language?itemPerPage=-1&enabled=true');

    const allLanguages = useMemo(() => languages && languages.data
        .reduce((a, b) => ({
            ...a,
            [b.language_code]: {
                id: b.id,
                name: b.name,
                priority: b.priority,
                language_code: b.language_code,
                icon: b.icon && b.icon.access_url,
                url: b.id ? `/language/${b.id}/messages.json` : null
            }
        }), {}), [languages]);

    const availableLanguages = useMemo(() => {
        if (allLanguages && Object.keys(allLanguages).length)
            return allLanguages;
        return {en: {name: 'English', messages: {}}};
    }, [allLanguages]);

    return <BootstrapLanguageProvider defaultLanguage="en" languages={availableLanguages} loader={useLanguage}>
        {children}
    </BootstrapLanguageProvider>
}
