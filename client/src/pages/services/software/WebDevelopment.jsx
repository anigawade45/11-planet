import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function WebDevelopment() {
  const service = getServiceById("web-development");
  return <ServiceDetailPageLayout service={service} />;
}
