import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Shield, 
  Users, 
  Clock, 
  Award, 
  CheckCircle2, 
  Star,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import Navbar from "@/components/Navbar";
import heroRider from "@/assets/hero-rider.jpg";
import aboutTraining from "@/assets/about-training.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const Index = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-background pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div className="order-2 md:order-1 animate-fade-in">
              <img 
                src={heroRider} 
                alt="Professional motorcycle rider with helmet"
                className="w-full h-auto rounded-lg shadow-strong"
              />
            </div>

            {/* Right Side - Content */}
            <div className="order-1 md:order-2 animate-fade-in space-y-6">
              <Badge className="bg-accent text-accent-foreground text-sm px-4 py-2 font-semibold">
                Open to everyone aged 6 and over
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Discover Our World
              </h1>
              
              <p className="text-2xl text-muted-foreground">
                High-quality training on two wheels.
              </p>

              {/* Star Rating */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-8 h-8 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-lg font-semibold text-foreground">Star Reviews</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  size="lg"
                  onClick={scrollToContact}
                  className="w-full sm:w-auto"
                >
                  Book Your First Class
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={scrollToCourses}
                  className="w-full sm:w-auto"
                >
                  View Courses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Side - Text */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                About
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Antiga Team33accessoires Driving School</span> is much more than just a motorcycle riding school. Founded in 2024 by <span className="font-semibold text-foreground">Guillaume Antiga</span> (World Endurance Championship rider and winner of the 24 Hours of Le Mans motorcycle race), our school offers riding courses adapted to all ages and skill levels.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From motorcycle rentals to equipment, we provide a complete experience for motorcycle enthusiasts. Located in <span className="font-semibold text-foreground">Blois (41)</span> and <span className="font-semibold text-foreground">Escource (40)</span>, book online for a unique two-wheeled adventure.
              </p>
            </div>

            {/* Right Side - Image */}
            <div className="overflow-hidden rounded-lg shadow-strong">
              <img 
                src={aboutTraining} 
                alt="Professional motorcycle training facility with instructors and modern bikes"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Certified Instructors</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  All our trainers are government-certified with years of teaching experience
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Safety First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Modern safety equipment and comprehensive insurance coverage for all students
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>1-on-1 Coaching</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Personalized attention ensuring you master every skill at your own pace
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-muted/30">
        {/* Placeholder for Shop */}
        <div id="shop" className="absolute -top-20"></div>
        {/* Placeholder for Events */}
        <div id="events" className="absolute -top-20"></div>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Training Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the course that fits your skill level and goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary">
              <CardHeader>
                <Badge className="w-fit mb-2 bg-accent text-accent-foreground">Most Popular</Badge>
                <CardTitle className="text-2xl">Beginner's Course</CardTitle>
                <div className="text-3xl font-bold text-primary mt-2">$299</div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Perfect for first-time riders
                </CardDescription>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>10 hours of training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Basic controls & balance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Safety fundamentals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>All equipment included</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" onClick={scrollToContact}>
                  Enroll Now
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <CardTitle className="text-2xl">Advanced Course</CardTitle>
                <div className="text-3xl font-bold text-primary mt-2">$399</div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  For experienced riders
                </CardDescription>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>12 hours of training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Advanced techniques</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Emergency maneuvers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>High-speed control</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" variant="outline" onClick={scrollToContact}>
                  Enroll Now
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <CardTitle className="text-2xl">Safety Training</CardTitle>
                <div className="text-3xl font-bold text-primary mt-2">$249</div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Build confidence on the road
                </CardDescription>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>8 hours of training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Defensive riding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Risk awareness</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Weather conditions</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" variant="outline" onClick={scrollToContact}>
                  Enroll Now
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-soft hover:shadow-strong transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <CardTitle className="text-2xl">License Prep</CardTitle>
                <div className="text-3xl font-bold text-primary mt-2">$349</div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Pass your test with confidence
                </CardDescription>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>10 hours of training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Test simulation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Theory & practice</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>95% pass rate</span>
                  </li>
                </ul>
                <Button className="w-full mt-6" variant="outline" onClick={scrollToContact}>
                  Enroll Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Why Choose ProRide?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Award className="w-12 h-12 text-primary" />,
                title: "Government Certified",
                description: "All instructors are officially certified and regularly updated with latest training methods"
              },
              {
                icon: <Users className="w-12 h-12 text-primary" />,
                title: "Personalized Coaching",
                description: "One-on-one attention ensuring you master every technique at your pace"
              },
              {
                icon: <Clock className="w-12 h-12 text-primary" />,
                title: "Flexible Timings",
                description: "Weekend and evening slots available to fit your busy schedule"
              },
              {
                icon: <BookOpen className="w-12 h-12 text-primary" />,
                title: "Modern Fleet",
                description: "Latest model training bikes with full safety features and regular maintenance"
              },
              {
                icon: <Shield className="w-12 h-12 text-primary" />,
                title: "Comprehensive Insurance",
                description: "Full coverage for all students during training sessions"
              },
              {
                icon: <Star className="w-12 h-12 text-primary" />,
                title: "95% Pass Rate",
                description: "Our students consistently achieve excellent results on their licensing tests"
              }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              What Our Students Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Johnson",
                role: "Beginner Course Graduate",
                content: "I was nervous about learning to ride, but the instructors at ProRide made me feel confident from day one. Passed my test on the first try!",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Advanced Course Graduate",
                content: "The advanced techniques I learned here took my riding to the next level. Professional instruction with real-world applications.",
                rating: 5
              },
              {
                name: "Emma Williams",
                role: "Safety Course Graduate",
                content: "After a minor accident, I took the safety course to rebuild my confidence. Best decision ever. I feel so much more aware on the road now.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="shadow-soft">
                <CardHeader>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Training Facility
            </h2>
            <p className="text-lg text-muted-foreground">
              Modern equipment, safe environment, professional setup
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-lg shadow-soft hover:shadow-strong transition-all duration-300 hover:scale-105">
              <img 
                src={gallery1} 
                alt="Training facility with practice cones and marked lanes" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-soft hover:shadow-strong transition-all duration-300 hover:scale-105">
              <img 
                src={gallery2} 
                alt="Professional motorcycle safety equipment and helmets" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-soft hover:shadow-strong transition-all duration-300 hover:scale-105">
              <img 
                src={gallery3} 
                alt="Fleet of modern training motorcycles" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Contact us today to book your first lesson or learn more about our courses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white shadow-strong">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-white text-center">Location</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-white/90">123 Rider Street</p>
                <p className="text-white/90">Downtown District</p>
                <p className="text-white/90">City, State 12345</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white shadow-strong">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-white text-center">Phone</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-white/90 mb-2">Call us today</p>
                <p className="text-xl font-semibold text-white">(555) 123-4567</p>
                <p className="text-white/90 text-sm mt-2">Mon-Sat: 8AM - 8PM</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white shadow-strong">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-white text-center">Email</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-white/90 mb-2">Send us a message</p>
                <p className="text-lg text-white break-all">info@proride.com</p>
                <p className="text-white/90 text-sm mt-2">24/7 support</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="hero" 
              size="lg"
              className="text-lg"
            >
              Book Your First Class Today
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2024 ProRide Motorcycle Training School. All rights reserved.</p>
          <p className="text-sm mt-2 text-background/70">
            Government certified • Licensed instructors • Comprehensive insurance
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
