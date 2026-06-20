import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/features/services/data/servicesData';

export default function ARVR() {
  const service = getServiceById("ar-vr");
  return <ServiceDetailPageLayout service={service} />;
}
