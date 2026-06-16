import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function MLModels() {
  const service = getServiceById("ml-models");
  return <ServiceDetailPageLayout service={service} />;
}
