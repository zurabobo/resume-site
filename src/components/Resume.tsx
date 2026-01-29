import { useResumeStore } from "../stores/resumeStore"
import { UserStar, Award } from "lucide-react"
import { ResumeSection } from "../shared/ui/ResumeSection"

export const Resume = () => {
  const { t, resumeData } = useResumeStore()

  return (
    <article aria-labelledby="resume-title">
      <ResumeSection title={t("experience")} icon={<UserStar size={18} />}>
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-medium italic text-[#3F4650]">
                {t(exp.titleKey)}
              </h3>
              <p className="text-sm text-[#97AAC3] italic">{t(exp.datesKey)}</p>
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
        <div className="space-y-3">
          {resumeData.skills.map((skill, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <span className="text-sm font-bold min-w-[220px] text-[#545E6C] italic">
                {t(skill.nameKey)}
              </span>

              <div className="flex-1 h-3 overflow-hidden relative">
                <div
                  className="h-full bg-[#7bc2d3] transition-all duration-1500 ease-out"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </ResumeSection>
    </article>
  )
}
