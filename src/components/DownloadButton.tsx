import { Button } from "../shared/ui/Button";
import { useResumeStore } from "../stores/resumeStore";
import { Download } from "lucide-react";

export const DownloadButton = () => {
  const { lang, t, resumeData } = useResumeStore();

  const handleDownload = async () => {
    const [{ pdf }, { CVDocument }] = await Promise.all([
      import("@react-pdf/renderer"),
      import("./CVDocument"),
    ]);
    const blob = await pdf(<CVDocument t={t} resumeData={resumeData} />).toBlob();
    const url = URL.createObjectURL(blob);
    const fileName = `Zurab_Bobokhidze_CV_${lang}.pdf`;
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Button onClick={handleDownload} size="md">
      <Download className="w-4 h-4 mr-[5px]" strokeWidth={2.5} />
      <p className="text-[12px]">PDF</p>
    </Button>
  );
};
