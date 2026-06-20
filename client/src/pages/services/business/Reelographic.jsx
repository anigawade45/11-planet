import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from '@/components/services/data/servicesData';

export default function Reelographic() {
  const service = getServiceById("reelographic");
  return <ServiceDetailPageLayout service={service} />;
}
