import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function RaspberryPiProjects() {
  const service = getServiceById("raspberry-pi-projects");
  return <ServiceDetailPageLayout service={service} />;
}
