import { Router, Route, Switch } from "wouter";
import Home from "./pages/home";
import ShowDetail from "./pages/show-detail";

export default function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/show/:id" component={ShowDetail} />
        <Route>
          <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-charcoal mb-4">404 - Page Not Found</h1>
              <p className="text-lg text-medium-gray">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        </Route>
      </Switch>
    </Router>
  );
}