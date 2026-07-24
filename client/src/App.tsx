import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import TextAnalysis from "./pages/TextAnalysis";
import ImageAnalysis from "./pages/ImageAnalysis";
import VideoAnalysis from "./pages/VideoAnalysis";
import SourceCredibility from "./pages/SourceCredibility";
import History from "./pages/History";
import About from "./pages/About";
import DatasetsModels from "./pages/DatasetsModels";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import EthicsStatement from "./pages/EthicsStatement";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/analyze/text"} component={TextAnalysis} />
      <Route path={"/analyze/image"} component={ImageAnalysis} />
      <Route path={"/analyze/video"} component={VideoAnalysis} />
      <Route path={"/analyze/source"} component={SourceCredibility} />
      <Route path={"/history"} component={History} />
      <Route path={"/about"} component={About} />
      <Route path={"/datasets-models"} component={DatasetsModels} />
      <Route path={"/terms"} component={TermsOfService} />
      <Route path={"/privacy"} component={PrivacyPolicy} />
      <Route path={"/ethics"} component={EthicsStatement} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
