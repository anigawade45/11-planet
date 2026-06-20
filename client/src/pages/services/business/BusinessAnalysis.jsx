import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function BusinessAnalysis() {
  const service = getServiceById("business-analysis");
  return <ServiceDetailPageLayout service={service} />;
}
