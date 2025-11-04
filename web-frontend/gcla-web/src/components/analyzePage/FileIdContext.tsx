import {type ReactNode} from "react";
import {useSearchParams} from "react-router-dom";
import { IdContext } from "@scripts/contexts";

export default function FileIdContext({children}: {children: ReactNode}) {
    const [searchParams] = useSearchParams();
    const fileId = searchParams.get('fileId');

    return (
        <IdContext.Provider value={fileId}>
            {children}
        </IdContext.Provider>
    )
}