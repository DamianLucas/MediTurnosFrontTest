
import { RouterProvider } from "react-router"
import { appRouter } from "./router/app.routes"

export const MediTurnosApp = () => {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  )
}
