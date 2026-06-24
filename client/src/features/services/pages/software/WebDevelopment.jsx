import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function WebDevelopment() {
  const service = getServiceById("web-development");
  return <ServiceDetailPageLayout service={service} />;
}
