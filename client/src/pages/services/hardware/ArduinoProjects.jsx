import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function ArduinoProjects() {
  const service = getServiceById("arduino-projects");
  return <ServiceDetailPageLayout service={service} />;
}
