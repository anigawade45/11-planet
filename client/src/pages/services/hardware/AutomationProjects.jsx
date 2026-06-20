import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function AutomationProjects() {
  const service = getServiceById("automation-projects");
  return <ServiceDetailPageLayout service={service} />;
}
