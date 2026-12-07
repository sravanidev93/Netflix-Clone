
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import ErrorBoundary from "./ErrorPage";
import Layout from "./components/layout";
import Browse from "./pages/browse";
import Header from "./components/header";

function AppRouter() {
  const router = createBrowserRouter(createRoutesFromElements(
    <>
      <Route path="/" element={<Header />} errorElement={<ErrorBoundary />} />
      <Route path="/login" element={"Login"} errorElement={<ErrorBoundary />} />
      <Route path="/browse" element={<Layout />} errorElement={<ErrorBoundary />}>
        <Route index element={<Browse />} />
        <Route path="genre" element={"Genres"} />
        <Route path="genre/movies" element={"Movies"} />

      </Route>
      <Route path="/latest" element={<Layout />} errorElement={<ErrorBoundary />}>
        <Route index element={"New and Popular"}></Route>
      </Route>
    </>
  ))
  return <RouterProvider router={router} />
}
export default function App() {
  return <AppRouter />
}