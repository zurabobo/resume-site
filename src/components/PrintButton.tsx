import { Button } from "../shared/ui/Button";
import { useResumeStore } from "../stores/resumeStore";
import { Printer } from "lucide-react";

export const PrintButton = () => {
  const { lang } = useResumeStore();

  const handlePrint = () => {
    const fileMap = {
      ka: "/pdfs/Zurab_Bobokhidze_CV_ka.pdf",
      ru: "/pdfs/Zurab_Bobokhidze_CV_ru.pdf",
      en: "/pdfs/Zurab_Bobokhidze_CV_en.pdf",
    };

    const pdfUrl = fileMap[lang] || "/pdfs/Zurab_Bobokhidze_CV_en.pdf";

    window.open(pdfUrl, "_blank");
  };

  return (
    <Button onClick={handlePrint} size="md" >
      <Printer className="w-4 h-4 mr-[5px]" strokeWidth={2.5} /> <p className="text-[12px]">PDF</p>
    </Button>
  );
};
