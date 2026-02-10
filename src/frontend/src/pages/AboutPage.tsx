import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Shield, Truck } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { icon: Award, title: 'Quality Assured', description: '100% genuine Sivakasi products' },
    { icon: Shield, title: 'Safe Products', description: 'Certified and tested for safety' },
    { icon: Heart, title: 'Customer First', description: 'Your satisfaction is our priority' },
    { icon: Truck, title: 'Fast Delivery', description: 'Timely delivery across India' },
  ];

  return (
    <div className="container px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-festive-red md:text-5xl">About Us</h1>

        <Card className="mb-12">
          <CardContent className="p-8">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Sivakasi Sri Lakshmi Fireworks is a trusted crackers shop based in Sivakasi, the fireworks capital of India. We provide high-quality, safe, and affordable crackers for all festivals and celebrations. With years of experience, we ensure customer satisfaction, timely delivery, and genuine Sivakasi products.
            </p>
          </CardContent>
        </Card>

        <h2 className="mb-8 text-center text-3xl font-bold text-festive-red">Our Values</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {values.map((value, index) => (
            <Card key={index} className="border-festive-gold/20">
              <CardContent className="flex items-start gap-4 p-6">
                <value.icon className="h-10 w-10 flex-shrink-0 text-festive-red" />
                <div>
                  <h3 className="mb-2 text-xl font-bold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-gradient-to-r from-festive-red/10 via-festive-orange/10 to-festive-gold/10 p-8 text-center">
          <h2 className="mb-4 text-2xl font-bold text-festive-red">Why Choose Us?</h2>
          <ul className="space-y-2 text-lg text-muted-foreground">
            <li>✓ Direct from Sivakasi manufacturers</li>
            <li>✓ Competitive wholesale and retail prices</li>
            <li>✓ Wide range of crackers for all occasions</li>
            <li>✓ Safe packaging and secure delivery</li>
            <li>✓ Excellent customer support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
