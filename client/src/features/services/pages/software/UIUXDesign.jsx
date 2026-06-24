import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function UIUXDesign() {
  const service = getServiceById("ui-ux-design");
  return <ServiceDetailPageLayout service={service} />;
}
