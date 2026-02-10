import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Shield, Info } from 'lucide-react';

export default function SafetyLegalPage() {
  const safetyTips = [
    'Always read and follow the instructions on the product label',
    'Light crackers in open spaces away from buildings and flammable materials',
    'Keep a bucket of water or sand nearby for emergencies',
    'Never hold lit crackers in your hand',
    'Maintain a safe distance after lighting crackers',
    'Do not attempt to relight crackers that did not ignite properly',
    'Store crackers in a cool, dry place away from heat sources',
    'Dispose of used crackers properly',
    'Keep pets indoors during fireworks displays',
    'Wear cotton clothes while bursting crackers',
  ];

  return (
    <div className="container px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-festive-red md:text-5xl">
          Safety & Legal Information
        </h1>

        <Alert className="mb-8 border-festive-red bg-festive-red/10">
          <AlertTriangle className="h-5 w-5 text-festive-red" />
          <AlertDescription className="text-lg font-semibold">
            Fireworks should be used responsibly under adult supervision
          </AlertDescription>
        </Alert>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-festive-red">
              <Shield className="h-6 w-6" />
              Fireworks Safety Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {safetyTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-festive-red text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl text-festive-red">
              <Info className="h-6 w-6" />
              Government Regulations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              All fireworks sold by Sivakasi Sri Lakshmi Fireworks comply with the regulations set by the Government of India and the Petroleum and Explosives Safety Organisation (PESO).
            </p>
            <p>
              Our products are manufactured following strict quality and safety standards. Each product is tested and certified before being made available for sale.
            </p>
            <p>
              We strongly encourage customers to follow all local laws and regulations regarding the use of fireworks in their area. Some regions may have specific restrictions on timing, noise levels, or types of fireworks permitted.
            </p>
            <p className="font-semibold text-foreground">
              By purchasing from us, you agree to use fireworks responsibly and in accordance with all applicable laws and safety guidelines.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-festive-red">For Children</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Children should only use crackers specifically designed for kids and always under strict adult supervision.
            </p>
            <p>
              We recommend sparklers and ground-based fireworks for children. Avoid aerial fireworks and loud crackers for young children.
            </p>
            <p className="font-semibold text-foreground">
              Safety first! Make celebrations memorable for the right reasons.
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 rounded-lg bg-gradient-to-r from-festive-red/10 via-festive-orange/10 to-festive-gold/10 p-6 text-center">
          <p className="text-lg font-semibold text-festive-red">
            Celebrate Responsibly, Celebrate Safely!
          </p>
          <p className="mt-2 text-muted-foreground">
            For any safety concerns or questions, please contact our customer support team.
          </p>
        </div>
      </div>
    </div>
  );
}
