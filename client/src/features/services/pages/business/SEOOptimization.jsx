import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function SEOOptimization() {
  const service = getServiceById("seo-optimization");
  return <ServiceDetailPageLayout service={service} />;
}
