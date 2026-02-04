import Stripe from 'stripe';

// Lazy initialization to handle build-time when env vars aren't available
let _stripe: Stripe | null = null;

export function getStripe(): Stripe | null {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      return null;
    }
    _stripe = new Stripe(key, {
      apiVersion: '2024-12-18.acacia' as Stripe.LatestApiVersion,
      typescript: true,
    });
  }
  return _stripe;
}

// Helper to get Stripe instance with null check
function getStripeOrThrow(): Stripe {
  const s = getStripe();
  if (!s) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }
  return s;
}

export const stripe = {
  get checkout() { return getStripeOrThrow().checkout; },
  get customers() { return getStripeOrThrow().customers; },
  get subscriptions() { return getStripeOrThrow().subscriptions; },
  get billingPortal() { return getStripeOrThrow().billingPortal; },
  get webhooks() { return getStripeOrThrow().webhooks; },
};

export const SUBSCRIPTION_PLANS = {
  free: {
    name: 'Free',
    price: 0,
    features: [
      'Daily recipe suggestions',
      'Basic meal calendar',
      'Limited Chef Gouty interactions (10/day)',
    ],
    limits: {
      chefInteractions: 10,
      savedRecipes: 20,
      calendarWeeks: 1,
    },
  },
  premium: {
    name: 'Premium',
    priceId: process.env.STRIPE_PREMIUM_PRICE_ID,
    price: 9.99,
    features: [
      'Unlimited recipe suggestions',
      'Full meal calendar',
      'Unlimited Chef Gouty interactions',
      'Voice commands',
      'Recipe image generation',
      'Nutritional analysis',
      'Shopping list generation',
    ],
    limits: {
      chefInteractions: -1, // unlimited
      savedRecipes: -1,
      calendarWeeks: 52,
    },
  },
  family: {
    name: 'Family',
    priceId: process.env.STRIPE_FAMILY_PRICE_ID,
    price: 14.99,
    features: [
      'Everything in Premium',
      'Up to 5 family members',
      'Shared meal calendar',
      'Individual dietary preferences',
      'Family shopping lists',
    ],
    limits: {
      chefInteractions: -1,
      savedRecipes: -1,
      calendarWeeks: 52,
      familyMembers: 5,
    },
  },
} as const;

export type PlanType = keyof typeof SUBSCRIPTION_PLANS;

export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
): Promise<Stripe.Checkout.Session> {
  return stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
  });
}

export async function createCustomer(
  email: string,
  name?: string
): Promise<Stripe.Customer> {
  return stripe.customers.create({
    email,
    name,
  });
}

export async function getCustomerSubscription(
  customerId: string
): Promise<Stripe.Subscription | null> {
  const subscriptions = await stripe.subscriptions.list({
    customer: customerId,
    status: 'active',
    limit: 1,
  });

  return subscriptions.data[0] ?? null;
}

export async function cancelSubscription(
  subscriptionId: string
): Promise<Stripe.Subscription> {
  return stripe.subscriptions.cancel(subscriptionId);
}

export async function createBillingPortalSession(
  customerId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

export function constructWebhookEvent(
  payload: string | Buffer,
  signature: string
): Stripe.Event {
  return stripe.webhooks.constructEvent(
    payload,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );
}
