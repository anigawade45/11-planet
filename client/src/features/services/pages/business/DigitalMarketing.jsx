import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function DigitalMarketing() {
  const service = getServiceById("digital-marketing");
  return <ServiceDetailPageLayout service={service} />;
}
