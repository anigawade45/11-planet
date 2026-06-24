import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function DeepLearning() {
  const service = getServiceById("deep-learning");
  return <ServiceDetailPageLayout service={service} />;
}
