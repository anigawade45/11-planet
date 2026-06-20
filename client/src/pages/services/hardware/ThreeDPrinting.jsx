import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function ThreeDPrinting() {
  const service = getServiceById("3d-printing");
  return <ServiceDetailPageLayout service={service} />;
}
