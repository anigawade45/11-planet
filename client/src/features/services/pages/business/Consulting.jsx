import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function Consulting() {
  const service = getServiceById("consulting");
  return <ServiceDetailPageLayout service={service} />;
}
