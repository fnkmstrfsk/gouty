import { NextRequest, NextResponse } from 'next/server';
import { constructWebhookEvent, stripe } from '@/lib/stripe';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  try {
    const event = constructWebhookEvent(body, signature);
    const supabase = await createServiceClient();

    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const customerId = subscription.customer as string;

        // Get customer email
        const customer = await stripe.customers.retrieve(customerId);
        if (customer.deleted) break;

        const email = customer.email;
        if (!email) break;

        // Determine subscription tier
        const priceId = subscription.items.data[0]?.price.id;
        let tier: 'free' | 'premium' | 'family' = 'free';

        if (priceId === process.env.STRIPE_PREMIUM_PRICE_ID) {
          tier = 'premium';
        } else if (priceId === process.env.STRIPE_FAMILY_PRICE_ID) {
          tier = 'family';
        }

        // Update user's subscription tier
        const { error } = await supabase
          .from('users')
          .update({
            subscription_tier: tier,
            stripe_customer_id: customerId,
            stripe_subscription_id: subscription.id,
            updated_at: new Date().toISOString(),
          })
          .eq('email', email);

        if (error) {
          console.error('Error updating user subscription:', error);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const customerId = subscription.customer as string;

        // Downgrade to free tier
        const { error } = await supabase
          .from('users')
          .update({
            subscription_tier: 'free',
            stripe_subscription_id: null,
            updated_at: new Date().toISOString(),
          })
          .eq('stripe_customer_id', customerId);

        if (error) {
          console.error('Error downgrading user subscription:', error);
        }
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        const customerId = invoice.customer as string;

        // Log payment failure - could trigger an email notification
        console.warn(`Payment failed for customer ${customerId}`);
        break;
      }

      case 'checkout.session.completed': {
        const session = event.data.object;

        // Handle successful checkout
        if (session.mode === 'subscription') {
          console.log('Subscription checkout completed:', session.id);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 400 }
    );
  }
}
