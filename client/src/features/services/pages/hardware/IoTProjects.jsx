import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function IoTProjects() {
  const service = getServiceById("iot-projects");
  return <ServiceDetailPageLayout service={service} />;
}
