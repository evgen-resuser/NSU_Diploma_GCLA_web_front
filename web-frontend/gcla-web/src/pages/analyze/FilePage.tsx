import AnalyzePage from "./AnalyzePage.tsx";
import FileIdContext from "@components/analyzePage/FileIdContext";

export default function FilePage() {
    return (
        <FileIdContext>
            <AnalyzePage/>
        </FileIdContext>
    )
}