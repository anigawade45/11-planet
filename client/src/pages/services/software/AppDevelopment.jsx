import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function AppDevelopment() {
  const service = getServiceById("app-development");
  return <ServiceDetailPageLayout service={service} />;
}
