import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Shield, Truck, Users, Star } from 'lucide-react';

export default function HomePage() {
  const highlights = [
    { icon: Sparkles, text: '100% Sivakasi made crackers' },
    { icon: Shield, text: 'Safe & eco-friendly products' },
    { icon: Users, text: 'Wholesale & retail orders accepted' },
    { icon: Truck, text: 'Doorstep delivery available' },
  ];

  const reviews = [
    { name: 'Rajesh Kumar', rating: 5, text: 'Best quality crackers in Sivakasi! Fast delivery and great prices.' },
    { name: 'Priya Sharma', rating: 5, text: 'Excellent service and genuine products. Highly recommended!' },
    { name: 'Arun Patel', rating: 5, text: 'Safe crackers for kids. Very satisfied with the purchase.' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/generated/hero-fireworks.dim_1920x800.png)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        <div className="container relative z-10 flex h-full flex-col items-start justify-center px-4 text-white">
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Welcome to Sivakasi Sri Lakshmi Fireworks – Premium Quality Crackers at Best Prices
          </h1>
          <p className="mb-8 max-w-2xl text-lg md:text-xl text-white/90">
            Experience the joy of celebrations with authentic Sivakasi crackers. Buy crackers online from the fireworks capital of India.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <Button size="lg" className="bg-festive-red hover:bg-festive-red/90 text-white font-semibold">
                Shop Now
              </Button>
            </Link>
            <Link to="/products">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-festive-red">
                View Crackers List
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="secondary">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-gradient-to-r from-festive-red/5 via-festive-orange/5 to-festive-gold/5 py-16">
        <div className="container px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight, index) => (
              <Card key={index} className="border-festive-gold/20 hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <highlight.icon className="mb-4 h-12 w-12 text-festive-red" />
                  <p className="font-medium">{highlight.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section className="bg-gradient-to-r from-festive-red via-festive-orange to-festive-gold py-12">
        <div className="container px-4 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">🎆 Diwali Special Offers! 🎆</h2>
          <p className="mb-6 text-lg md:text-xl">
            Get up to 20% off on selected crackers. Limited time offer!
          </p>
          <Link to="/products">
            <Button size="lg" variant="secondary" className="font-semibold">
              Shop Diwali Offers
            </Button>
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16">
        <div className="container px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-festive-red md:text-4xl">
            What Our Customers Say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, index) => (
              <Card key={index} className="border-festive-gold/20">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-festive-gold text-festive-gold" />
                    ))}
                  </div>
                  <p className="mb-4 text-muted-foreground">{review.text}</p>
                  <p className="font-semibold text-festive-red">- {review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-festive-red/10 via-festive-orange/10 to-festive-gold/10 py-16">
        <div className="container px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold text-festive-red md:text-4xl">
            Ready to Light Up Your Celebrations?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Browse our extensive collection of Sivakasi crackers and place your order today!
          </p>
          <Link to="/products">
            <Button size="lg" className="bg-festive-red hover:bg-festive-red/90 text-white font-semibold">
              Explore Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
