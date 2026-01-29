import { Resume } from "./components/Resume";
import { DownloadButton } from "./components/DownloadButton";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { RightSide } from "./components/RightSide";
import { PrintButton } from "./components/PrintButton";

function App() {
  return (
    <div
      id="resume-content"
      className="min-h-screen flex flex-col items-center justify-center p-4 print:bg-white print:p-0 "
    >
      <header className="max-w-4xl flex-col mb-4 print:hidden flex justify-between items-center fixed top-[20px] right-[80px]">
        <div className="flex items-center gap-6">
          <LanguageSwitcher />
        </div>
        <div className="flex gap-2">
          <DownloadButton />
          <PrintButton />
        </div>
      </header>
      <div className="w-full max-w-[1000px] block md:flex md:flex-row-reverse">
        <RightSide />
        <main className="w-full max-w-[700px] bg-white shadow-[-2px_0px_5px_0px_rgba(0,_0,_0,_0.1)] md:p-[60px] p-[30px] print:shadow-none print:p-0">
          <Resume />
        </main>
      </div>
    </div>
  );
}

export default App;
