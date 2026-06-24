import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function RoboticsProjects() {
  const service = getServiceById("robotics-projects");
  return <ServiceDetailPageLayout service={service} />;
}
