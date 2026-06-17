import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function Consulting() {
  const service = getServiceById("consulting");
  return <ServiceDetailPageLayout service={service} />;
}
