import { useResumeStore } from "../stores/resumeStore";
import { Mail, Phone, Github, Linkedin, Facebook } from "lucide-react";

export const RightSide = () => {
  const { t, resumeData, lang } = useResumeStore();
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "zura.bobo@gmail.com",
      href: "mailto:zura.bobo@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+995 511 104 370",
      href: "tel:+995511104370",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "zurabobo",
      href: "https://github.com/zurabobo",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "zura-bobokhidze",
      href: "http://linkedin.com/in/zura-bobokhidze",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "facebook.com/zura.bobobkhize",
      href: "https://www.facebook.com/share/1SiyMYCJ55/?mibextid=wwXIfr",
    },
  ];

  return (
    <div className="w-full md:max-w-[300px] bg-[#42a8c0]">
      <div className="p-[30px] bg-[#35869a]">
        <div className="w-32 h-32 mt-[0] mx-[auto] mb-[10px] rounded-full overflow-hidden border border-gray-300 shadow-md">
          <img src="/avatar.jpg" alt="Zurab Bobokhidze" className="w-full h-full object-cover" />
        </div>
        <h1 id="resume-title" className="text-2xl text-[white] text-center  italic font-bold mb-2">
          {t(resumeData.name)}
        </h1>
        <p className="text-base text-[#FFFFFF99] text-center  italic">20.12.1985</p>
      </div>
      <ul className="space-y-3 p-[30px] max-w-[300px]">
        {contacts.map(({ icon: Icon, label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[white] italic  hover:underline transition"
            >
              <Icon className="w-5 h-5" aria-hidden />
              <span className="text-sm font-medium">{value}</span>
            </a>
          </li>
        ))}
      </ul>
      <section className="space-y-3 p-[30px] max-w-[300px]">
        <h2
          className="text-base italic uppercase text-[white] font-bold mb-2"
          style={{
            fontFamily: lang === "ka" ? '"FiraGO", sans-serif' : "Roboto, sans-serif",
          }}
        >
          {t("education")}
        </h2>
        {resumeData.education.map((edu, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-sm font-medium italic text-[white] mb-[6px]">{t(edu.degreeKey)}</h3>
            <p className="text-sm text-[#FFFFFF99] leading-tight  italic">
              {t(edu.institutionKey)}
            </p>
            <p className="text-sm text-[#FFFFFF99] leading-none  italic">
              {t(edu.datesKey)}
            </p>
          </div>
        ))}
      </section>
      <section className="space-y-1 p-[30px] max-w-[300px]">
        <h2
          className="text-base italic uppercase text-[white] font-bold mb-2"
          style={{
            fontFamily: lang === "ka" ? '"FiraGO", sans-serif' : "Roboto, sans-serif",
          }}
        >
          {t("languages")}
        </h2>
        {resumeData.languages.map((langItem, index) => (
          <div key={index} className="flex ">
            <h3
              className={`
text-sm font-medium italic text-[white]  mr-[4px]
${lang === "ru" ? "leading-none" : "leading-tight"}
`}
            >
              {t(langItem.languageKey)}
            </h3>
            <span className="text-sm text-[#FFFFFF99] leading-tight  italic">
              {t(langItem.levelKey)}
            </span>
          </div>
        ))}
      </section>
      <section className="space-y-1 p-[30px] max-w-[300px]">
        <h2
          className="text-base italic uppercase text-[white] font-bold mb-2"
          style={{
            fontFamily: lang === "ka" ? '"FiraGO", sans-serif' : "Roboto, sans-serif",
          }}
        >
          {t("aboutMe")}
        </h2>
        {resumeData.aboutMe.map((langItem, index) => (
          <div key={index} className="flex ">
            <h3
              className={`
text-sm font-medium italic text-[white]  mr-[4px]
${lang === "ru" ? "leading-none" : "leading-tight"}
`}
            >
              {t(langItem.infoKey)}
            </h3>
          </div>
        ))}
      </section>
    </div>
  );
};
