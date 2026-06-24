import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function MLModels() {
  const service = getServiceById("ml-models");
  return <ServiceDetailPageLayout service={service} />;
}
