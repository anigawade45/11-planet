import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function AIApplication() {
  const service = getServiceById("ai-application");
  return <ServiceDetailPageLayout service={service} />;
}
