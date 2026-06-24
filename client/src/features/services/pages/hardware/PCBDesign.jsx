import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function PCBDesign() {
  const service = getServiceById("pcb-design");
  return <ServiceDetailPageLayout service={service} />;
}
