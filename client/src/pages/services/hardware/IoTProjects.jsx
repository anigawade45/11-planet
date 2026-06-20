import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function IoTProjects() {
  const service = getServiceById("iot-projects");
  return <ServiceDetailPageLayout service={service} />;
}
