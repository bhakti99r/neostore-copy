import { lazy, Suspense } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Footer } from "../layout/footer";
// import { Header } from "../layout/header";
import { AuthProvider } from "../shared/context/authProvider";
import { RecoilRoot } from "recoil";

const Routing = lazy(() => import("./route"));

export const App = () => {
  return (
    <RecoilRoot>
      <AuthProvider>
        <Router>
          <Suspense fallback={<>Loading...</>}>
            <main>
              <Routing />
            </main>
            <Footer />
          </Suspense>
        </Router>
      </AuthProvider>
    </RecoilRoot>
  );
};
