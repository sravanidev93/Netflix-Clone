
import { isRouteErrorResponse,useRouteError } from "react-router-dom";

export default function ErrorBoundary(){

    const error=useRouteError();

    let errorMessage="something went wrong";

    if (isRouteErrorResponse(error)){
        errorMessage=error.statusText || error.data?.message || errorMessage;
    } else if(error instanceof Error){
        errorMessage=error.message;
    }
    return <div>
        <h1>OOPS</h1>
        <p>{errorMessage}</p>
    </div>

}