import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function UIUXDesign() {
  const service = getServiceById("ui-ux-design");
  return <ServiceDetailPageLayout service={service} />;
}
