import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function Branding() {
  const service = getServiceById("branding");
  return <ServiceDetailPageLayout service={service} />;
}
