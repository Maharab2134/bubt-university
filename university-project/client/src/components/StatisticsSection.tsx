import { useEffect, useRef, useState } from 'react';

interface StatisticProps {
  target: number;
  label: string;
  delay: number;
}

function StatisticCounter({ target, label, delay }: StatisticProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepValue = target / steps;
      const stepTime = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const newCount = Math.min(Math.floor(stepValue * currentStep), target);
        setCount(newCount);

        if (currentStep >= steps) {
          clearInterval(timer);
          setCount(target);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isVisible, target]);

  return (
    <div 
      ref={elementRef}
      className="text-center" 
      data-aos="fade-up" 
      data-aos-delay={delay}
    >
      <div className="stat-counter">
        {count.toLocaleString()}+
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
}

export default function StatisticsSection() {
  return (
    <section id="statistics" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatisticCounter target={15000} label="Students" delay={100} />
          <StatisticCounter target={500} label="Faculty" delay={200} />
          <StatisticCounter target={200} label="Programs" delay={300} />
          <StatisticCounter target={50} label="Years Legacy" delay={400} />
        </div>
      </div>
    </section>
  );
}
