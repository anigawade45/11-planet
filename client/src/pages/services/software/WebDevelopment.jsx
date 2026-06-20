import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function WebDevelopment() {
  const service = getServiceById("web-development");
  return <ServiceDetailPageLayout service={service} />;
}
