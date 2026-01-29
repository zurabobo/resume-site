import type { ReactNode } from "react"
import { useResumeStore } from "../../stores/resumeStore"

interface ResumeSectionProps {
  title: string
  icon: ReactNode
  children: ReactNode
}

export const ResumeSection = ({ title, icon, children }: ResumeSectionProps) => {
  const { lang } = useResumeStore()

  return (
    <section className="mb-16">
      <div className="flex items-center mb-[20px]">
        <div className="w-8 h-8 bg-[#2d7788] rounded-full p-[5px] flex items-center justify-center text-white">
          {icon}
        </div>

        <h2
          className="text-[20px] uppercase text-[#2d7788] italic font-medium ml-2"
          style={{
            fontFamily: lang === "ka" ? '"FiraGO", sans-serif' : "Roboto, sans-serif",
          }}
        >
          {title}
        </h2>
      </div>

      {children}
    </section>
  )
}
