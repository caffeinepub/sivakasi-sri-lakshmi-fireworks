import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

export default function SupportPage() {
  const faqs = [
    {
      question: 'Is home delivery available?',
      answer: 'Yes, we provide doorstep delivery across Tamil Nadu and other parts of India. Delivery charges may vary based on location and order value.',
    },
    {
      question: 'Do you sell wholesale?',
      answer: 'Absolutely! We accept both wholesale and retail orders. For bulk orders, please contact us directly for special pricing and arrangements.',
    },
    {
      question: 'Are crackers safe and certified?',
      answer: 'Yes, all our crackers are manufactured in Sivakasi following strict safety standards. They are certified and tested for quality and safety.',
    },
    {
      question: 'What are delivery timelines?',
      answer: 'Standard delivery takes 3-5 business days. For urgent orders or during festival seasons, please contact us for expedited delivery options.',
    },
  ];

  return (
    <div className="container px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-festive-red md:text-5xl">Customer Support</h1>

        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <Card className="border-festive-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-festive-red" />
                Call Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                Speak with our customer service team
              </p>
              <a href="tel:+919876543210">
                <Button variant="outline" className="w-full">
                  +91 98765 43210
                </Button>
              </a>
            </CardContent>
          </Card>

          <Card className="border-festive-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SiWhatsapp className="h-5 w-5 text-festive-red" />
                WhatsApp Chat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                Quick support via WhatsApp
              </p>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Chat on WhatsApp
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-festive-red">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="mt-8 rounded-lg bg-gradient-to-r from-festive-red/10 via-festive-orange/10 to-festive-gold/10 p-6 text-center">
          <p className="text-lg text-muted-foreground">
            Still have questions? Feel free to reach out to us via phone or WhatsApp!
          </p>
        </div>
      </div>
    </div>
  );
}
