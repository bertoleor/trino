import { CheckoutStep2Hero } from './checkout-step2-hero';
import { CheckoutStep2Logistics } from './checkout-step2-logistics';

export function CheckoutStep2Page({ locale }: { locale: string }) {
  return (
    <div className="min-h-screen bg-cream">
      <CheckoutStep2Hero locale={locale} activeStep={2} />
      <CheckoutStep2Logistics locale={locale} />
    </div>
  );
}