import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function DigitalMarketing() {
  const service = getServiceById("digital-marketing");
  return <ServiceDetailPageLayout service={service} />;
}
