
import { Outlet } from "react-router-dom"
import Header from "./header"
export default function Layout() {
    console.log("hi");
    return <>
        <Header />
        <main>
            <Outlet />
        </main>
        <footer></footer>
    </>
}