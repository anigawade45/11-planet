import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function AutomationProjects() {
  const service = getServiceById("automation-projects");
  return <ServiceDetailPageLayout service={service} />;
}
