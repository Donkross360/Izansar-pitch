import React, { useState, useEffect } from 'react';
import { ChevronDown, Zap, GraduationCap, Sprout, Heart, CreditCard, ArrowRight, Target, Globe, TrendingUp, Users, Menu, X, Smartphone, Wifi, DollarSign, Calendar, MapPin, CheckCircle, AlertTriangle, Lightbulb, BarChart3, Shield, Clock } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const solutions = [
    {
      icon: Zap,
      name: 'SolarShare',
      title: 'P2P Energy Trading Platform',
      problem: 'Nigeria alone spends $22B yearly on diesel generators due to grid failures. Solar panel adoption is growing (30% CAGR in Africa), but excess energy is wasted because there\'s no way to share it.',
      solution: 'A blockchain + IoT-powered marketplace where producers (solar owners) sell excess energy via smart meters, consumers buy cheap, clean energy in real-time, and payments are automated via mobile money/USSD.',
      whyItWorks: [
        'Nigeria\'s 2023 Electricity Act legalizes mini-grids and peer-to-peer energy trading',
        'Companies like Lumos, Daystar Power, and M-KOPA have already deployed solar systems',
        'Transaction fee (5-10%) per kWh traded + partnerships with solar installers'
      ],
      impact: {
        year1: '10,000 users in Lagos/Abuja',
        year3: 'Expansion to Kenya & South Africa'
      },
      revenue: 'Transaction fees (5-10%) + Hardware partnerships',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: GraduationCap,
      name: 'EduAI',
      title: 'AI-Powered Mobile Learning',
      problem: '1 teacher per 58 students in Nigeria (UNESCO). 80% of African students lack access to STEM education. Language barrier: Curricula are often in English/French, ignoring local languages.',
      solution: 'A WhatsApp/Telegram-integrated AI tutor that teaches math, science, coding via chat/voice in Yoruba, Swahili, Hausa, etc. Works offline and uses gamification (badges, leaderboards).',
      whyItWorks: [
        'WhatsApp has 98% penetration in Nigeria—no app download needed',
        'AI reduces need for expensive human tutors',
        'Freemium: Basic access free, premium at $1/month + B2B school integration'
      ],
      impact: {
        year1: '500,000 users (Nigeria & Kenya)',
        year3: 'Partnership with governments for national adoption'
      },
      revenue: 'Freemium model ($1/month) + B2B school integration',
      gradient: 'from-blue-400 to-purple-500'
    },
    {
      icon: Sprout,
      name: 'FarmVoice',
      title: 'AI & Voice-Based Farming Assistant',
      problem: 'Post-harvest losses cost Africa $48B yearly (AfDB). Farmers rely on guesswork due to lack of data.',
      solution: 'A USSD/voice-based AI assistant that analyzes soil/weather via satellite data, sends voice alerts, and connects farmers to buyers via mobile marketplace.',
      whyItWorks: [
        'No smartphone required: Works on basic phones via SMS/voice calls',
        'Partnership potential with Hello Tractor, AFEX, and OCP Africa',
        'Subscription: $0.50/month for premium alerts + 3% marketplace transaction fee'
      ],
      impact: {
        year1: '100,000 farmers in Nigeria & Ghana',
        year3: 'Expansion to East Africa'
      },
      revenue: 'Subscription ($0.50/month) + Marketplace fees (3%)',
      gradient: 'from-green-400 to-emerald-500'
    },
    {
      icon: Heart,
      name: 'DocNow',
      title: 'AI Telemedicine Platform',
      problem: '1 doctor per 5,000 patients in Nigeria (WHO). 70% of Africans live >50km from a hospital.',
      solution: 'A low-bandwidth telemedicine app featuring AI symptom checker (like Ada Health), video calls with doctors (optimized for 2G networks), and prescription delivery via motorcycle couriers.',
      whyItWorks: [
        'Kenya\'s M-Tiba already shows mobile health works in Africa',
        'Huge demand for accessible healthcare solutions',
        'Pay-per-consultation ($2-5) + corporate subscriptions for employers/insurers'
      ],
      impact: {
        year1: '50,000 users in Nigeria',
        year3: 'Expansion to Francophone Africa'
      },
      revenue: 'Pay-per-consultation ($2-5) + Corporate subscriptions',
      gradient: 'from-red-400 to-pink-500'
    },
    {
      icon: CreditCard,
      name: 'JaraScore',
      title: 'Alternative Credit Scoring System',
      problem: '400M Africans are credit-invisible (World Bank). Banks reject 80% of loan applications due to lack of collateral.',
      solution: 'A blockchain-based credit system that tracks mobile money transactions, utility bill payments, and social reputation (community endorsements).',
      whyItWorks: [
        'Integration partnerships with MTN MoMo, Paga, Opay',
        'Addresses massive unbanked population with alternative data',
        'Lender fee (1-2% per loan) + data insights revenue for banks'
      ],
      impact: {
        year1: '200,000 users in Nigeria',
        year3: 'Pan-African credit bureau'
      },
      revenue: 'Lender fees (1-2%) + Data insights for banks',
      gradient: 'from-indigo-400 to-blue-500'
    }
  ];

  const stats = [
    { number: '600M+', label: 'Lack Electricity', icon: Zap, detail: 'Yet solar adoption is surging across Africa' },
    { number: '90M+', label: 'Children Out of School', icon: GraduationCap, detail: 'But smartphone penetration is skyrocketing' },
    { number: '60%', label: 'Africans Unbanked', icon: CreditCard, detail: 'Yet mobile money dominates transactions' },
    { number: '$48B', label: 'Yearly Harvest Losses', icon: Sprout, detail: 'Yet agritech adoption remains low' }
  ];

  const investmentReasons = [
    {
      icon: Target,
      title: 'First-Mover Advantage',
      description: 'Leading P2P solar and AI EdTech solutions in underserved markets with regulatory tailwinds',
      details: ['Nigeria\'s 2023 Electricity Act enables P2P energy trading', 'WhatsApp integration bypasses app store barriers', 'Blockchain credit scoring addresses 400M unbanked Africans']
    },
    {
      icon: TrendingUp,
      title: 'Revenue Diversification',
      description: 'Five scalable verticals reducing risk and maximizing growth potential',
      details: ['Energy: Transaction fees + hardware partnerships', 'Education: Freemium + B2B school contracts', 'Agriculture: Subscriptions + marketplace commissions']
    },
    {
      icon: Users,
      title: 'Regulatory Tailwinds',
      description: 'Perfect timing with Africa\'s digital transformation and supportive policies',
      details: ['Nigeria\'s Electricity Act legalizes mini-grids', 'African Continental Free Trade Area boosts expansion', 'Government digitization initiatives create partnerships']
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]');
      let current = 'hero';

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          current = section.getAttribute('data-section') || 'hero';
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(`[data-section="${sectionId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const AnimatedCounter = ({ target, suffix = '' }: { target: string; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const numericTarget = parseInt(target.replace(/[^0-9]/g, ''));
    
    useEffect(() => {
      const increment = numericTarget / 50;
      const timer = setInterval(() => {
        setCount(prev => {
          if (prev + increment >= numericTarget) {
            clearInterval(timer);
            return numericTarget;
          }
          return prev + increment;
        });
      }, 30);
      
      return () => clearInterval(timer);
    }, [numericTarget]);

    return (
      <span>{Math.floor(count)}{target.includes('M') ? 'M' : target.includes('B') ? 'B' : ''}{suffix}</span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Izansar LTD</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['hero', 'vision', 'opportunity', 'solutions', 'investment'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors duration-200 hover:text-blue-300 ${
                    activeSection === section ? 'text-blue-300' : 'text-white'
                  }`}
                >
                  {section === 'hero' ? 'Home' : section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-blue-300 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/10 backdrop-blur-md border-t border-white/20">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['hero', 'vision', 'opportunity', 'solutions', 'investment'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left px-3 py-2 text-white hover:bg-white/20 rounded-md transition-colors capitalize"
                  >
                    {section === 'hero' ? 'Home' : section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section data-section="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-emerald-600/20"></div>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              Revolutionizing Africa's Tech Landscape
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Driving digital transformation through scalable IT solutions in energy, education, 
              agriculture, healthcare, and financial inclusion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={() => scrollToSection('vision')}
                className="group bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-8 py-4 rounded-full transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="font-semibold">Explore Our Vision</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('solutions')}
                className="border-2 border-blue-300 text-blue-300 hover:bg-blue-300 hover:text-blue-900 px-8 py-4 rounded-full transition-all duration-300 font-semibold"
              >
                View Solutions
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-blue-300" />
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section data-section="vision" className="py-20 bg-gradient-to-r from-blue-900/30 to-indigo-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Vision & Mission</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Transforming Africa through technology-driven solutions that address the continent's most pressing challenges
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-gradient-to-br from-blue-600/20 to-emerald-600/20 rounded-3xl p-8 border border-blue-400/30">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Vision</h3>
              <p className="text-lg text-blue-100 leading-relaxed">
                To become Africa's leading IT solutions provider, driving digital transformation in high-impact sectors.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-600/20 to-indigo-600/20 rounded-3xl p-8 border border-emerald-400/30">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-300">Mission</h3>
              <p className="text-lg text-blue-100 leading-relaxed">
                To leverage technology in solving Africa's most pressing challenges—energy, education, agriculture, healthcare, and financial inclusion—through scalable, locally adapted innovations.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-3xl p-8 border border-orange-400/30 text-center">
            <h3 className="text-2xl font-bold mb-4 text-orange-300">Our Strategic Approach</h3>
            <p className="text-lg text-blue-100 mb-6">
              Build <strong>mobile-first, AI-driven, decentralized solutions</strong> that leapfrog legacy systems
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-orange-500/20 text-orange-200 px-4 py-2 rounded-full border border-orange-400/30">Mobile-First</span>
              <span className="bg-orange-500/20 text-orange-200 px-4 py-2 rounded-full border border-orange-400/30">AI-Driven</span>
              <span className="bg-orange-500/20 text-orange-200 px-4 py-2 rounded-full border border-orange-400/30">Decentralized</span>
              <span className="bg-orange-500/20 text-orange-200 px-4 py-2 rounded-full border border-orange-400/30">Locally Adapted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunity Section */}
      <section data-section="opportunity" className="py-20 bg-gradient-to-r from-indigo-900/50 to-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Africa's Pivotal Moment</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Massive challenges create unprecedented opportunities for innovative solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-blue-300 mb-2">
                  <AnimatedCounter target={stat.number} />
                </div>
                <p className="text-blue-100 font-semibold mb-2">{stat.label}</p>
                <p className="text-sm text-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-emerald-600/20 to-blue-600/20 rounded-2xl p-8 border border-emerald-400/30 text-center">
            <AlertTriangle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Why This Matters Now</h3>
            <p className="text-lg text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Africa is at a pivotal moment where massive infrastructure gaps create unique opportunities 
              for leapfrog technologies. While traditional systems failed, mobile-first solutions can 
              bypass legacy infrastructure entirely.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section data-section="solutions" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Five Game-Changing Solutions</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Scalable technology platforms designed to transform key sectors across Africa
            </p>
          </div>

          <div className="space-y-16">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Header */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-r ${solution.gradient} rounded-2xl flex items-center justify-center`}>
                        <solution.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold">{solution.name}</h3>
                        <p className="text-xl text-blue-300">{solution.title}</p>
                      </div>
                    </div>
                  </div>

                  {/* Problem & Solution */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-red-300 mb-3 flex items-center space-x-2">
                        <AlertTriangle className="w-5 h-5" />
                        <span>The Problem in Depth</span>
                      </h4>
                      <p className="text-red-100 leading-relaxed">{solution.problem}</p>
                    </div>

                    <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-emerald-300 mb-3 flex items-center space-x-2">
                        <Lightbulb className="w-5 h-5" />
                        <span>Our Solution</span>
                      </h4>
                      <p className="text-emerald-100 leading-relaxed">{solution.solution}</p>
                    </div>

                    <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-blue-300 mb-3 flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5" />
                        <span>Why This Will Work</span>
                      </h4>
                      <ul className="space-y-2">
                        {solution.whyItWorks.map((reason, idx) => (
                          <li key={idx} className="text-blue-100 flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Impact & Revenue */}
                  <div className="space-y-6">
                    <div className="bg-purple-500/20 border border-purple-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-purple-300 mb-3 flex items-center space-x-2">
                        <TrendingUp className="w-5 h-5" />
                        <span>Projected Impact</span>
                      </h4>
                      <div className="space-y-3">
                        <div className="bg-purple-600/20 rounded-lg p-3">
                          <div className="text-sm text-purple-200 mb-1">Year 1</div>
                          <div className="text-purple-100 font-semibold">{solution.impact.year1}</div>
                        </div>
                        <div className="bg-purple-600/20 rounded-lg p-3">
                          <div className="text-sm text-purple-200 mb-1">Year 3</div>
                          <div className="text-purple-100 font-semibold">{solution.impact.year3}</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-xl p-6">
                      <h4 className="font-bold text-yellow-300 mb-3 flex items-center space-x-2">
                        <DollarSign className="w-5 h-5" />
                        <span>Revenue Model</span>
                      </h4>
                      <p className="text-yellow-100">{solution.revenue}</p>
                    </div>

                    <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 rounded-xl p-6 group-hover:scale-105 transition-transform duration-300">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-300">Detailed Analysis</span>
                        <ArrowRight className="w-5 h-5 text-indigo-300 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Section */}
      <section data-section="investment" className="py-20 bg-gradient-to-r from-blue-900/50 to-indigo-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Invest in Us?</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              First-mover advantage across five scalable verticals with regulatory tailwinds
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {investmentReasons.map((reason, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-center">{reason.title}</h3>
                <p className="text-blue-100 text-center mb-6">{reason.description}</p>
                <ul className="space-y-2">
                  {reason.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-blue-200 flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-3xl p-12 mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold mb-6">Next Steps</h3>
              <p className="text-xl opacity-90 mb-8">
                Ready to transform Africa's tech landscape together?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white/20 rounded-2xl p-6 text-center">
                <DollarSign className="w-12 h-12 text-white mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Seed Funding</h4>
                <p className="text-lg opacity-90">$500K to launch SolarShare & EduAI</p>
              </div>
              <div className="bg-white/20 rounded-2xl p-6 text-center">
                <Users className="w-12 h-12 text-white mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Pilot Partnerships</h4>
                <p className="text-lg opacity-90">MTN, Flutterwave, state governments</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full font-semibold transition-colors duration-300 flex items-center space-x-2 mx-auto sm:mx-0">
                <Calendar className="w-5 h-5" />
                <span>Schedule Meeting</span>
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 mx-auto sm:mx-0">
                <BarChart3 className="w-5 h-5" />
                <span>Download Pitch Deck</span>
              </button>
            </div>
          </div>

          {/* Company Details */}
          <div className="text-center border-t border-white/20 pt-8">
            <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h4 className="text-lg font-bold mb-4 text-blue-300">Pitch Presentation</h4>
              <div className="space-y-2 text-blue-200">
                <p><strong>Prepared for:</strong> Izansar LTD</p>
                <p><strong>Prepared by:</strong> Mart Young</p>
                <p><strong>Date:</strong> 11/08/2025</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm text-blue-300 italic">
                  "Let's build the future of Africa—profitably and impactfully."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;