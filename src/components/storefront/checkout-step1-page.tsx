import { CheckoutStep1Hero } from './checkout-step1-hero';
import { CheckoutStep1Form } from './checkout-step1-form';
import { CheckoutStep1Footer } from './checkout-step1-footer';

export function CheckoutStep1Page({ locale }: { locale: string }) {
  return (
    <div className="min-h-screen bg-cream">
      <CheckoutStep1Hero locale={locale} />
      <CheckoutStep1Form locale={locale} />
      <CheckoutStep1Footer locale={locale} />
    </div>
  );
}