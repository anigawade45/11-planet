import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function Reelographic() {
  const service = getServiceById("reelographic");
  return <ServiceDetailPageLayout service={service} />;
}
