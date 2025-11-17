import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Monitor, Laptop, HardDrive, Cpu, Shield, Network, Wrench, CheckCircle, Clock, Users, Building2, BadgeCheck, RefreshCw } from "lucide-react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import computerAmcHero from "@/assets/computer-amc-hero.png";
import computerAmcNetwork from "@/assets/computer-amc-network.png";
import computerAmcOffice from "@/assets/computer-amc-office.png";

const ComputerAMCServices = () => {
  const whyChooseUs = [
    { icon: CheckCircle, title: "Guaranteed onsite & remote IT support" },
    { icon: Clock, title: "SLA-based response for critical issues" },
    { icon: BadgeCheck, title: "Certified hardware & networking engineers" },
    { icon: RefreshCw, title: "Regular preventive maintenance" },
    { icon: Wrench, title: "Hardware & software troubleshooting" },
    { icon: Shield, title: "Antivirus monitoring & updates" },
    { icon: Users, title: "Affordable PC AMC plans for SMEs & enterprises" },
    { icon: Building2, title: "Monthly or quarterly IT health reports" }
  ];

  const amcCoverage = [
    {
      icon: Monitor,
      title: "Hardware Support",
      items: [
        "Desktop & laptop repair",
        "HDD, RAM, SMPS, motherboard diagnostics",
        "System performance tuning",
        "Overheating & fan cleaning"
      ]
    },
    {
      icon: Cpu,
      title: "Software Support",
      items: [
        "Windows installation & upgrade",
        "Driver installation",
        "Antivirus setup & security scan",
        "Outlook/email configuration",
        "Slow system optimization"
      ]
    },
    {
      icon: Network,
      title: "Network Support",
      items: [
        "LAN troubleshooting",
        "Router/WiFi configuration",
        "IP setup & network security check"
      ]
    },
    {
      icon: RefreshCw,
      title: "Preventive Maintenance",
      items: [
        "Quarterly system cleaning",
        "Backup verification",
        "System health report",
        "Thermal paste & hardware check"
      ]
    }
  ];

  const amcPlans = [
    {
      name: "Basic AMC",
      features: [
        "Remote support",
        "Quarterly maintenance",
        "Antivirus updates",
        "Email & phone support"
      ],
      gradient: "from-blue-600 to-cyan-500"
    },
    {
      name: "Standard AMC",
      features: [
        "Includes all Basic features",
        "Monthly onsite visit",
        "Hardware diagnostics",
        "Priority support"
      ],
      gradient: "from-purple-600 to-blue-500",
      popular: true
    },
    {
      name: "Premium AMC",
      features: [
        "Unlimited onsite visits",
        "Same-day SLA",
        "Backup & security monitoring",
        "Annual IT audit & report"
      ],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const benefits = [
    { icon: Clock, title: "Minimize IT downtimes", description: "Keep your systems running smoothly" },
    { icon: Cpu, title: "Increase system performance & lifespan", description: "Optimize hardware and software" },
    { icon: Shield, title: "Strengthen data security", description: "Protect your critical information" },
    { icon: CheckCircle, title: "Reduce repair and maintenance costs", description: "Preventive care saves money" },
    { icon: Monitor, title: "Continuous IT monitoring", description: "24/7 system health tracking" },
    { icon: Users, title: "Dedicated team for your business", description: "Expert support when you need it" }
  ];

  const industries = [
    "Corporate Offices",
    "Schools",
    "Hospitals",
    "Hotels",
    "Retail",
    "Manufacturing",
    "Construction",
    "Finance"
  ];

  const howItWorks = [
    { step: 1, title: "Free site assessment", description: "We evaluate your IT infrastructure" },
    { step: 2, title: "Customized AMC plan", description: "Tailored to your specific needs" },
    { step: 3, title: "Asset documentation & onboarding", description: "Complete inventory and setup" },
    { step: 4, title: "Scheduled preventive maintenance", description: "Regular health checks" },
    { step: 5, title: "Monthly/quarterly performance reports", description: "Detailed insights and analytics" }
  ];

  const faqs = [
    {
      question: "Does Cybaem Tech provide onsite computer repair?",
      answer: "Yes, onsite support is provided based on your AMC plan."
    },
    {
      question: "Are replacement parts included in the AMC?",
      answer: "No, parts are billed separately."
    },
    {
      question: "Can Cybaem Tech manage AMC for multiple branches?",
      answer: "Yes, we support multi-location IT infrastructure."
    },
    {
      question: "How often do you provide maintenance visits?",
      answer: "Quarterly or monthly depending on the plan."
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Helmet>
        <title>Computer AMC Services by Cybaem Tech – Annual Maintenance for Computers & Office IT Systems</title>
        <meta name="description" content="Cybaem Tech provides reliable Computer AMC (Annual Maintenance Contract) solutions for computers, laptops, and IT infrastructure. Fast onsite support, preventive maintenance, expert troubleshooting." />
        <link rel="canonical" href="https://www.cybaemtech.com/computer-amc-services" />
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="Computer AMC Services, PC AMC Services, Annual Maintenance for Computers, Computer AMC in India, Cybaem Tech, onsite computer support, IT maintenance services, PC AMC plans, computer support company in India, computer repair services, desktop & laptop AMC, IT maintenance contract, network support services" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Computer AMC Services by Cybaem Tech – Annual Maintenance for Computers" />
        <meta property="og:description" content="Reliable Computer AMC solutions with fast onsite support, preventive maintenance, and expert troubleshooting for businesses." />
        <meta property="og:url" content="https://www.cybaemtech.com/computer-amc-services" />
        <meta property="og:image" content="https://www.cybaemtech.com/assets/computer-amc-hero.png" />
        <meta property="og:site_name" content="Cybaem Tech" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Computer AMC Services by Cybaem Tech" />
        <meta name="twitter:description" content="Annual Maintenance Contracts for computers & IT systems with expert support" />
        <meta name="twitter:image" content="https://www.cybaemtech.com/assets/computer-amc-hero.png" />
      </Helmet>

      <Header />
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animate-delay-200"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animate-delay-700"></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={computerAmcHero} 
            alt="Computer AMC Services" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-purple-900/70 to-black/90"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60"></div>
        </div>
        
        <div className="relative container mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8">
              Computer AMC
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Annual Maintenance Contracts designed to keep your computers, laptops, and IT infrastructure running smoothly throughout the year
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 text-lg hover-lift shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
                  Get a Free AMC Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose Cybaem Tech for Computer AMC?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional IT support and maintenance that keeps your business running
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift card-interactive animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-white font-medium">{item.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What Our AMC Covers Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Our AMC Covers
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive coverage for all your IT needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {amcCoverage.map((coverage, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift card-interactive animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <coverage.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-white text-xl">{coverage.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {coverage.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-gray-300 flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AMC Plans Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Cybaem Tech AMC Plans
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the plan that fits your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {amcPlans.map((plan, index) => (
              <Card key={index} className={`bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift card-interactive animate-slide-up ${plan.popular ? 'ring-2 ring-primary' : ''}`} style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader>
                  {plan.popular && (
                    <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-2">
                      MOST POPULAR
                    </div>
                  )}
                  <CardTitle className={`text-white text-2xl mb-2 bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-300 flex items-center">
                        <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Benefits of Cybaem Tech AMC
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Why businesses trust us for their IT maintenance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift card-interactive animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-white text-lg">{benefit.title}</CardTitle>
                  <CardDescription className="text-gray-300">
                    {benefit.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Support */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Industries We Support
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry, index) => (
              <div key={index} className="bg-gray-800/50 border border-gray-700 backdrop-blur-sm px-6 py-3 rounded-full text-white hover:bg-primary/20 transition-colors duration-300 animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How Cybaem Tech AMC Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple and transparent process from start to finish
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex items-start mb-8 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl mr-6 flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Not Included */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6 text-center">What's Not Included</h3>
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {[
                    "Replacement of hardware parts",
                    "Physical or liquid damage",
                    "Consumables (keyboard/mouse/toner)",
                    "Third-party software licensing"
                  ].map((item, index) => (
                    <li key={index} className="text-gray-300 flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Professional IT Infrastructure Management
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              State-of-the-art facilities and expert technicians for your complete IT support
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift animate-slide-up">
              <CardContent className="p-6">
                <img 
                  src={computerAmcNetwork} 
                  alt="Network Infrastructure Management" 
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-white mb-2">Network Infrastructure</h3>
                <p className="text-gray-300">Professional network setup, monitoring, and maintenance for optimal performance</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift animate-slide-up animate-delay-200">
              <CardContent className="p-6">
                <img 
                  src={computerAmcOffice} 
                  alt="Office IT Systems" 
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-white mb-2">Office IT Systems</h3>
                <p className="text-gray-300">Complete coverage for all your office computers, laptops, and peripherals</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 backdrop-blur-sm hover-lift animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader>
                  <CardTitle className="text-white text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get a Free AMC Quote from Cybaem Tech
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
              Looking for reliable Computer AMC Services for your office? Contact Cybaem Tech today for a free assessment and customized annual maintenance plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 text-lg hover-lift shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
                  Request Free Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ComputerAMCServices;
