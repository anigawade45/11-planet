import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function RaspberryPiProjects() {
  const service = getServiceById("raspberry-pi-projects");
  return <ServiceDetailPageLayout service={service} />;
}
