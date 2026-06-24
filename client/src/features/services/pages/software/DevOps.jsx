import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function DevOps() {
  const service = getServiceById("devops");
  return <ServiceDetailPageLayout service={service} />;
}
