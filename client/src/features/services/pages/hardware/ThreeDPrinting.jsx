import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function ThreeDPrinting() {
  const service = getServiceById("3d-printing");
  return <ServiceDetailPageLayout service={service} />;
}
