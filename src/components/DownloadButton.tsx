import { Button } from "../shared/ui/Button";
import { useResumeStore } from "../stores/resumeStore";
import { Download } from "lucide-react";

export const DownloadButton = () => {
  const { lang } = useResumeStore();

  const handleDownload = () => {
    const fileName = `Zurab_Bobokhidze_CV_${lang}.pdf`;
    const url = `/pdfs/${fileName}`;

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button onClick={handleDownload} size="md">
     <Download className="w-4 h-4 mr-[5px]" strokeWidth={2.5} /> <p className="text-[12px]">PDF</p>
    </Button>
  );
};
