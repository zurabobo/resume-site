import { useResumeStore } from "../stores/resumeStore";
import { languages, languageNames } from "../locales";
import { Button } from "../shared/ui/Button";

export const LanguageSwitcher = () => {
  const { lang, setLang } = useResumeStore();

  return (
    <div className="flex gap-2 print:hidden mb-[20px]">
      {languages.map((l) => (
        <Button key={l} active={lang === l} size="sm" variant="language" onClick={() => setLang(l)}>
          {languageNames[l]}
        </Button>
      ))}
    </div>
  );
};
