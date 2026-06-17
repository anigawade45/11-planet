import React from "react";
import ServiceDetailPageLayout from "../../../components/services/ServiceDetailPageLayout";
import { getServiceById } from "../../../data/servicesData";

export default function Reelographic() {
  const service = getServiceById("reelographic");
  return <ServiceDetailPageLayout service={service} />;
}
