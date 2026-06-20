import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function SEOOptimization() {
  const service = getServiceById("seo-optimization");
  return <ServiceDetailPageLayout service={service} />;
}
