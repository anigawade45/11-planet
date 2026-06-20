import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function AutomationProjects() {
  const service = getServiceById("automation-projects");
  return <ServiceDetailPageLayout service={service} />;
}
