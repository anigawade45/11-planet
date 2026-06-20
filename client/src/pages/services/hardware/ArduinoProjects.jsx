import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function ArduinoProjects() {
  const service = getServiceById("arduino-projects");
  return <ServiceDetailPageLayout service={service} />;
}
