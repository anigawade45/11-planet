import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function RaspberryPiProjects() {
  const service = getServiceById("raspberry-pi-projects");
  return <ServiceDetailPageLayout service={service} />;
}
