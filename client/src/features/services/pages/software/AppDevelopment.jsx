import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function AppDevelopment() {
  const service = getServiceById("app-development");
  return <ServiceDetailPageLayout service={service} />;
}
