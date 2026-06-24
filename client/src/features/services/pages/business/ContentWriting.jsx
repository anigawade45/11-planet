import React from "react";
import ServiceDetailPageLayout from '@/features/services/components/ServiceDetailPageLayout';
import { getServiceById } from '@/features/services/data/servicesData';

export default function ContentWriting() {
  const service = getServiceById("content-writing");
  return <ServiceDetailPageLayout service={service} />;
}
