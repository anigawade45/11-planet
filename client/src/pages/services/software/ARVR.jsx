import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function ARVR() {
  const service = getServiceById("ar-vr");
  return <ServiceDetailPageLayout service={service} />;
}
