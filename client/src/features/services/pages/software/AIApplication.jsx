import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function AIApplication() {
  const service = getServiceById("ai-application");
  return <ServiceDetailPageLayout service={service} />;
}
