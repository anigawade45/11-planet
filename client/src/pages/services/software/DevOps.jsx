import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function DevOps() {
  const service = getServiceById("devops");
  return <ServiceDetailPageLayout service={service} />;
}
