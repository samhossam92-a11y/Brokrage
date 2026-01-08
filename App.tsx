import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/lib/context";
import Layout from "@/components/layout";
import Home from "@/pages/home";
import Consultation from "@/pages/consultation";
import Results from "@/pages/results";
import BrokerLanding from "@/pages/broker-landing";
import BrokerProfile from "@/pages/broker-profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/consultation" component={Consultation} />
        <Route path="/results" component={Results} />
        <Route path="/join-as-broker" component={BrokerLanding} />
        <Route path="/broker/profile" component={BrokerProfile} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Router />
        <Toaster />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
