import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function DeepLearning() {
  const service = getServiceById("deep-learning");
  return <ServiceDetailPageLayout service={service} />;
}
