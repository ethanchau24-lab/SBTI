import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Paywall from "./pages/Paywall";
import Result from "./pages/Result";
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function App() {
  return (
    <PayPalScriptProvider options={{ clientId: "test" }}>
      <Elements stripe={stripePromise}>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/paywall" element={<Paywall />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </Router>
      </Elements>
    </PayPalScriptProvider>
  );
}
