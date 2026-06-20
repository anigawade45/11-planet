import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function PCBDesign() {
  const service = getServiceById("pcb-design");
  return <ServiceDetailPageLayout service={service} />;
}
