import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function RoboticsProjects() {
  const service = getServiceById("robotics-projects");
  return <ServiceDetailPageLayout service={service} />;
}
