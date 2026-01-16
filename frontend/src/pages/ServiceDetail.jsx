import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Building2, Code2, Ruler, Zap, Truck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { services } from '../data/mock';

const iconMap = {
  Building2,
  Code2,
  Ruler,
  Zap,
  Truck
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const Icon = iconMap[service.icon];
  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link to="/">
              <Button
                variant="ghost"
                className="text-white hover:text-rose-400 mb-4 hover:bg-white/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-rose-600 p-4 rounded-lg">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-white">{service.name}</h1>
                <p className="text-xl text-rose-400 mt-2">{service.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                About Our {service.name} Services
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                {service.fullDescription}
              </p>

              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {service.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-950 rounded-lg hover:shadow-lg transition-shadow"
                  >
                    <CheckCircle2 className="h-6 w-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Our Expertise
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.expertise.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 p-3 border-l-4 border-rose-600 dark:border-rose-400 bg-gray-50 dark:bg-gray-950"
                  >
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <Card className="sticky top-24 bg-gray-50 dark:bg-gray-950 border-none shadow-xl">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    Get Started
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    Ready to discuss your project? Contact us for a free consultation.
                  </p>
                  <Link to="/contact">
                    <Button className="w-full bg-rose-600 hover:bg-rose-700 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-rose-600/50 transition-all duration-300">
                      Contact Us
                    </Button>
                  </Link>

                  <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
                      Other Services
                    </h4>
                    <ul className="space-y-3">
                      {otherServices.map((s) => {
                        const OtherIcon = iconMap[s.icon];
                        return (
                          <li key={s.id}>
                            <Link
                              to={`/services/${s.slug}`}
                              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white dark:hover:bg-gray-900 transition-colors group"
                            >
                              <OtherIcon className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                                {s.name}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Partner with Beat Sphere Solutions for exceptional {service.name.toLowerCase()} services.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-rose-600/50 transition-all duration-300"
            >
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
