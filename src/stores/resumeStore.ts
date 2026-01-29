import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { ru, en, ka, type Language } from '../locales';
import type { Translations } from '../locales';

interface ResumeState {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof Translations) => string;
  resumeData: {
    name: keyof Translations;
    email: keyof Translations;
    phone: keyof Translations;
    summary: keyof Translations;
    experience: Array<{
      titleKey: keyof Translations;
      company: keyof Translations;
      datesKey: keyof Translations;
      descriptionKey: keyof Translations;
    }>;
    education: Array<{
      degreeKey: keyof Translations;
      institutionKey: keyof Translations;
      datesKey: keyof Translations;
    }>;
    languages: Array<{
      languageKey: keyof Translations,
      levelKey: keyof Translations,
    }>;
    aboutMe: Array<{
      aboutMeKey: keyof Translations,
      infoKey: keyof Translations,
    }>;
    skills: Array<{
      nameKey: keyof Translations;
      percentage: number;
    }>;
  };
}

const translations: Record<Language, Translations> = {
  ka,
  en,
  ru,
};

export const useResumeStore = create<ResumeState>()(
  devtools(
    persist(
      (set, get) => ({
        lang: 'ka', 
        setLang: (lang) => set({ lang }),

        t: (key) => {
          const { lang } = get();
          return translations[lang]?.[key] ?? translations.ka?.[key] ?? translations.en?.[key] ?? key;
        },

        resumeData: {
          name: 'name',
          email: 'email',
          phone: 'phone',
          summary: 'summary',
          experience: [
            {
              titleKey: 'expTitle1',
              company: 'expCompany1',
              datesKey: 'expDates1',
              descriptionKey: 'expDesc1',
            },
            {
              titleKey: 'expTitle3',
              company: 'expCompany3',
              datesKey: 'expDates3',
              descriptionKey: 'expDesc3',
            },
            {
              titleKey: 'expTitle2',
              company: 'expCompany2',
              datesKey: 'expDates2',
              descriptionKey: 'expDesc2',
            },

            {
              titleKey: 'expTitle4',
              company: 'expCompany4',
              datesKey: 'expDates4',
              descriptionKey: 'expDesc4',
            },
            {
              titleKey: 'expTitle5',
              company: 'expCompany5',
              datesKey: 'expDates5',
              descriptionKey: 'expDesc5',
            },
            {
              titleKey: 'expTitle6',
              company: 'expCompany6',
              datesKey: 'expDates6',
              descriptionKey: 'expDesc6',
            },
          ],
          education: [
            {
              degreeKey: 'eduDegree1',
              institutionKey: 'eduInstitution1',
              datesKey: 'eduDates1',
            },
            {
              degreeKey: 'eduDegree2',
              institutionKey: 'eduInstitution2',
              datesKey: 'eduDates2',
            },
          ],
          languages: [
            {
              languageKey: 'lang1',
              levelKey: 'langLevel1',
            },
            {
              languageKey: 'lang2',
              levelKey: 'langLevel2',
            },
            {
              languageKey: 'lang3',
              levelKey: 'langLevel3',
            },
          ],
          aboutMe: [
            {
              aboutMeKey: 'aboutMe',
              infoKey: 'aboutInfo',
            }
          ],
          skills: [
            { nameKey: 'skillReact', percentage: 98 },
            { nameKey: 'skillJs', percentage: 98 },
            { nameKey: 'skillAngular', percentage: 80 },
            { nameKey: 'skillMD', percentage: 90 },
            { nameKey: 'skillCss', percentage: 98 },
            { nameKey: 'skillPS', percentage: 90 },
            { nameKey: 'skillTech', percentage: 95 },
            { nameKey: 'skillMotivation', percentage: 100 },
          ],
        },
      }),
      { name: 'resume-storage' }
    )
  )
);