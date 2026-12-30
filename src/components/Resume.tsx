import { useResumeStore } from "../stores/resumeStore"
import { UserStar, Award, BriefcaseBusiness } from "lucide-react"
import { ResumeSection } from "../shared/ui/ResumeSection"

export const Resume = () => {
  const { t, resumeData } = useResumeStore()

  return (
    <article aria-labelledby="resume-title">
      <ResumeSection title={t("professionalSummary")} icon={<BriefcaseBusiness size={18} />}>
        <p className="text-[#545E6C] leading-relaxed">{t(resumeData.summary)}</p>
      </ResumeSection>

      <ResumeSection title={t("experience")} icon={<UserStar size={18} />}>
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between items-center gap-3">
              <h3 className="text-xl font-medium italic text-[#3F4650]">
                {t(exp.titleKey)}
              </h3>
              <p className="text-sm text-[#97AAC3] italic whitespace-nowrap">{t(exp.datesKey)}</p>
            </div>
            <p className="text-sm text-[#97AAC3] italic mb-[10px]">
              {t(exp.company)}
            </p>
            <p className="text-[#545E6C] whitespace-pre-wrap italic mb-10">
              {t(exp.descriptionKey)}
            </p>
          </div>
        ))}
      </ResumeSection>

      <ResumeSection title={t("skills")} icon={<Award size={18} />}>
        <ul className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill, index) => (
            <li
              key={index}
              className="rounded-md border border-[#D7E1E8] bg-[#F7FAFC] px-3 py-2 text-sm text-[#3F4650]"
            >
              {t(skill.nameKey)}
            </li>
          ))}
        </ul>
      </ResumeSection>
    </article>
  )
}
