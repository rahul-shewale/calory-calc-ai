import Link from 'next/link';
import HealthForm from '@/components/forms/HealthForm';

const features = [
  {
    icon: '🔥',
    title: 'BMR Calculator',
    description: 'Calculate your Basal Metabolic Rate using the precise Mifflin-St Jeor equation.',
    color: 'bg-orange-50',
  },
  {
    icon: '⚖️',
    title: 'BMI Tracking',
    description: 'Monitor your Body Mass Index with color-coded categories and trend tracking.',
    color: 'bg-blue-50',
  },
  {
    icon: '🥗',
    title: 'Nutrition Database',
    description: 'Search thousands of foods and log your daily nutrition intake with ease.',
    color: 'bg-green-50',
  },
  {
    icon: '📊',
    title: 'Progress Charts',
    description: 'Visualize your calorie, weight, and BMI trends with beautiful interactive charts.',
    color: 'bg-purple-50',
  },
  {
    icon: '💧',
    title: 'Water Tracker',
    description: 'Track your daily water intake with visual cup indicators and reminders.',
    color: 'bg-teal-50',
  },
  {
    icon: '📄',
    title: 'PDF Reports',
    description: 'Export your complete health report as a professional PDF document.',
    color: 'bg-pink-50',
  },
];

const steps = [
  {
    step: '01',
    title: 'Enter Your Details',
    description:
      'Input your age, gender, height, weight, and activity level into our smart calculator.',
  },
  {
    step: '02',
    title: 'Get Your Metrics',
    description:
      'Instantly receive your BMR, TDEE, BMI, target calories, and personalized macros.',
  },
  {
    step: '03',
    title: 'Track Your Progress',
    description:
      'Monitor trends over time, log meals, track water intake, and export reports.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6 backdrop-blur-sm">
            <span>🌟</span> Free Health Tracker — No Credit Card Required
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Track Your
            <br />
            <span className="text-yellow-300">Health Journey</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Calculate BMR, TDEE, BMI, and personalized macros. Log meals, track water intake, and
            visualize your progress with beautiful charts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#calculator"
              className="px-8 py-3.5 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors duration-200 shadow-lg"
            >
              Start Calculating Free
            </a>
            <Link
              href="/auth/signup"
              className="px-8 py-3.5 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors duration-200 backdrop-blur-sm border border-white/30"
            >
              Create Account
            </Link>
          </div>
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { value: '100%', label: 'Free Forever' },
              { value: '6+', label: 'Health Metrics' },
              { value: '20+', label: 'Food Items' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-yellow-300">{stat.value}</p>
                <p className="text-blue-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Calculate Your Metrics
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Fill in your details below for accurate calorie and health calculations.
              Results are saved automatically.
            </p>
          </div>
          <HealthForm />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Everything You Need to
              <span className="gradient-text"> Stay Healthy</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A complete toolkit for tracking your nutrition, fitness, and health goals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`p-6 rounded-2xl ${feature.color} hover:shadow-md transition-shadow duration-200`}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-500">Get started in under 2 minutes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={step.step} className="relative text-center">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-blue-100 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 gradient-bg text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Health?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of people tracking their nutrition and achieving their health goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="px-8 py-3.5 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors duration-200 shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-3.5 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors duration-200 border border-white/30"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
