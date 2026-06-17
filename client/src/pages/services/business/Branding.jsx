import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function Branding() {
  const service = getServiceById("branding");
  return <ServiceDetailPageLayout service={service} />;
}
