import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function ArduinoProjects() {
  const service = getServiceById("arduino-projects");
  return <ServiceDetailPageLayout service={service} />;
}
