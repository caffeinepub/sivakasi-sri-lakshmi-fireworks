import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../state/CartProvider';
import { useActor } from '../hooks/useActor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { DeliveryOption, PaymentOption } from '../backend';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCart();
  const { actor } = useActor();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    pincode: '',
  });
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>(DeliveryOption.standard);
  const [paymentOption, setPaymentOption] = useState<PaymentOption>(PaymentOption.cashOnDelivery);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
      setError('Please fill in all required fields');
      return;
    }

    if (!actor) {
      setError('Unable to connect to backend');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = items.map((item) => ({
        productId: BigInt(item.id),
        quantity: BigInt(item.quantity),
        price: BigInt(item.price),
      }));

      const total = BigInt(Math.round(getTotal()));

      const orderId = await actor.addOrder(
        formData.name,
        formData.phone,
        formData.address,
        formData.pincode,
        orderItems,
        total,
        deliveryOption,
        paymentOption
      );

      setOrderSuccess(Number(orderId));
      clearCart();
    } catch (err) {
      console.error('Order submission error:', err);
      setError('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0 && !orderSuccess) {
    navigate({ to: '/cart' });
    return null;
  }

  if (orderSuccess) {
    return (
      <div className="container px-4 py-16">
        <Card className="mx-auto max-w-2xl text-center">
          <CardContent className="pt-12 pb-12">
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-600" />
            <h2 className="mb-2 text-2xl font-bold text-festive-red">Order Placed Successfully!</h2>
            <p className="mb-4 text-muted-foreground">
              Your order ID is: <span className="font-bold">#{orderSuccess}</span>
            </p>
            <p className="mb-6 text-muted-foreground">
              Thank you for shopping with Sivakasi Sri Lakshmi Fireworks. We will contact you shortly to confirm your order.
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={() => navigate({ to: '/' })} variant="outline">
                Back to Home
              </Button>
              <Button onClick={() => navigate({ to: '/products' })} className="bg-festive-red hover:bg-festive-red/90">
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-festive-red md:text-4xl">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Customer Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Delivery Option</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={deliveryOption} 
                  onValueChange={(v) => setDeliveryOption(v as DeliveryOption)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value={DeliveryOption.standard} id="standard" />
                    <Label htmlFor="standard" className="cursor-pointer">
                      Standard Delivery (3-5 business days)
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Payment Option</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={paymentOption} 
                  onValueChange={(v) => setPaymentOption(v as PaymentOption)}
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value={PaymentOption.cashOnDelivery} id="cod" />
                      <Label htmlFor="cod" className="cursor-pointer">
                        Cash on Delivery
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value={PaymentOption.upi} id="upi" />
                      <Label htmlFor="upi" className="cursor-pointer">
                        UPI Payment
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value={PaymentOption.card} id="card" />
                      <Label htmlFor="card" className="cursor-pointer">
                        Debit/Credit Card
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-festive-red hover:bg-festive-red/90"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </Button>
          </form>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-semibold">₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-festive-red">₹{getTotal()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
