import Stripe from "stripe";
let stripe: Stripe | undefined;
export function getStripe(){ const key=process.env.STRIPE_SECRET_KEY; if(!key) return null; return stripe ??= new Stripe(key); }
