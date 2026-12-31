import { NotFoundMessage } from '@/components/NotFoundMessage'
import { SiteDocument } from '@/components/SiteDocument'
import { defaultSiteLocale } from '@/lib/site-locale'

/** The message follows the language of the address; the document itself is in the default language. */
export default function NotFound() {
    return (
        <SiteDocument locale={defaultSiteLocale} missing>
            <NotFoundMessage />
        </SiteDocument>
    )
}
