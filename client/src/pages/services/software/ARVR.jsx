import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function ARVR() {
  const service = getServiceById("ar-vr");
  return <ServiceDetailPageLayout service={service} />;
}
