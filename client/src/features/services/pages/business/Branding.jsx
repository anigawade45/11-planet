import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function Branding() {
  const service = getServiceById("branding");
  return <ServiceDetailPageLayout service={service} />;
}
