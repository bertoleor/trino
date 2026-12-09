import { CheckoutStepper } from './checkout-stepper';
import { CheckoutHero } from './checkout-hero';
import { CheckoutShippingTimeline } from './checkout-shipping-timeline';
import { CheckoutOrderSummary } from './checkout-order-summary';
import { CheckoutClubPoints } from './checkout-club-points';
import { CheckoutSocialShare } from './checkout-social-share';
import { CheckoutMuaAdvisory } from './checkout-mua-advisory';
import { CheckoutTrust } from './checkout-trust';
import { CheckoutCtaSection } from './checkout-cta-section';

export function CheckoutConfirmationPage({ locale, order }: { locale: string; order: { id: string; customerName: string; customerEmail: string } }) {
  return (
    <div className="min-h-screen bg-cream">
      {/* Stepper */}
      <CheckoutStepper locale={locale} activeStep={3} />

      {/* Hero Confirmation */}
      <CheckoutHero
        locale={locale}
        orderId={order.id}
        customerName={order.customerName}
        customerEmail={order.customerEmail}
      />

      {/* Main Content Grid */}
      <section className="w-full px-4 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <CheckoutShippingTimeline locale={locale} />
            <CheckoutOrderSummary locale={locale} />
            <CheckoutClubPoints locale={locale} />
          </div>

          {/* RIGHT COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <CheckoutSocialShare locale={locale} />
            <CheckoutMuaAdvisory locale={locale} />
            <CheckoutTrust locale={locale} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CheckoutCtaSection locale={locale} />
    </div>
  );
}